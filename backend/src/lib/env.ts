import "dotenv/config";

function required(name: string): string {
  const val = process.env[name];
  if (!val) {
    throw new Error(
      `Missing required env var: ${name}. Copy backend/.env.example to backend/.env and fill it in.`,
    );
  }
  return val;
}

function optional(name: string, fallback?: string): string | undefined {
  return process.env[name] || fallback;
}

const SUPABASE_URL = required("SUPABASE_URL").replace(/\/+$/, "");

export const env = {
  SUPABASE_URL,
  // Defaults derive directly from SUPABASE_URL. Override only if Supabase
  // changes the path or you front the project behind a custom domain.
  SUPABASE_JWKS_URL:
    optional("SUPABASE_JWKS_URL") ??
    `${SUPABASE_URL}/auth/v1/.well-known/jwks.json`,
  SUPABASE_JWT_ISSUER:
    optional("SUPABASE_JWT_ISSUER") ?? `${SUPABASE_URL}/auth/v1`,
  SUPABASE_JWT_AUDIENCE: optional("SUPABASE_JWT_AUDIENCE", "authenticated")!,
  SUPABASE_SECRET_KEY: optional("SUPABASE_SECRET_KEY"),
  ALLOWED_ORIGIN: optional("ALLOWED_ORIGIN", "http://localhost:5173")!,
  PORT: Number(process.env.PORT ?? 8787),
};
