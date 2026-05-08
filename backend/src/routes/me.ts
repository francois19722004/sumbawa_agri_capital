import { Hono } from "hono";
import { requireAuth } from "../middleware/auth";

const me = new Hono();

/**
 * GET /api/me
 * Returns the verified identity from the asymmetrically signed JWT.
 * Useful as a probe so the frontend can confirm the backend recognises
 * the current session.
 */
me.get("/", requireAuth, (c) => {
  const user = c.get("user");
  return c.json({
    id: user.sub,
    email: user.email ?? null,
    role: user.role ?? null,
    issuedAt: user.raw.iat ?? null,
    expiresAt: user.raw.exp ?? null,
  });
});

export { me };
