import type { Context, Next } from "hono";
import {
  createRemoteJWKSet,
  jwtVerify,
  errors as joseErrors,
  type JWTPayload,
} from "jose";
import { env } from "../lib/env";

/**
 * Asymmetric verification of Supabase user tokens.
 *
 * Supabase issues RS256 / ES256-signed JWTs when asymmetric signing is
 * enabled on the project. We pull the public keys from the JWKS endpoint
 * and verify each request locally. The backend never holds a shared
 * symmetric secret, and never needs to call Supabase to authenticate a
 * request.
 */
const JWKS = createRemoteJWKSet(new URL(env.SUPABASE_JWKS_URL), {
  cooldownDuration: 30_000,
  cacheMaxAge: 10 * 60 * 1000,
  timeoutDuration: 5_000,
});

export type AuthUser = {
  sub: string;
  email?: string;
  role?: string;
  raw: JWTPayload;
};

declare module "hono" {
  interface ContextVariableMap {
    user: AuthUser;
  }
}

function extractBearer(c: Context): string | null {
  const header =
    c.req.header("authorization") || c.req.header("Authorization");
  if (!header) return null;
  const [scheme, token] = header.split(" ");
  if (!scheme || scheme.toLowerCase() !== "bearer" || !token) return null;
  return token.trim();
}

export async function requireAuth(c: Context, next: Next) {
  const token = extractBearer(c);
  if (!token) {
    return c.json({ error: "missing_bearer_token" }, 401);
  }

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: env.SUPABASE_JWT_ISSUER,
      audience: env.SUPABASE_JWT_AUDIENCE,
    });

    if (!payload.sub) {
      return c.json({ error: "token_missing_subject" }, 401);
    }

    c.set("user", {
      sub: payload.sub,
      email: typeof payload.email === "string" ? payload.email : undefined,
      role: typeof payload.role === "string" ? payload.role : undefined,
      raw: payload,
    });

    await next();
  } catch (err) {
    if (
      err instanceof joseErrors.JWTExpired ||
      err instanceof joseErrors.JWTClaimValidationFailed ||
      err instanceof joseErrors.JWSSignatureVerificationFailed ||
      err instanceof joseErrors.JOSEError
    ) {
      return c.json({ error: "invalid_token", reason: err.code }, 401);
    }
    return c.json({ error: "auth_failure" }, 401);
  }
}

/**
 * Soft variant. Populates c.var.user when a valid token is present, but does
 * not reject the request when no token is sent.
 */
export async function optionalAuth(c: Context, next: Next) {
  const token = extractBearer(c);
  if (!token) {
    await next();
    return;
  }
  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: env.SUPABASE_JWT_ISSUER,
      audience: env.SUPABASE_JWT_AUDIENCE,
    });
    if (payload.sub) {
      c.set("user", {
        sub: payload.sub,
        email: typeof payload.email === "string" ? payload.email : undefined,
        role: typeof payload.role === "string" ? payload.role : undefined,
        raw: payload,
      });
    }
  } catch {
    // ignore, treat as anonymous
  }
  await next();
}
