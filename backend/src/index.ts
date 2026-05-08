import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { env } from "./lib/env";
import { me } from "./routes/me";

const app = new Hono();

app.use("*", logger());
app.use(
  "*",
  cors({
    origin: env.ALLOWED_ORIGIN.split(",").map((o) => o.trim()),
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["authorization", "content-type"],
    credentials: true,
    maxAge: 600,
  }),
);

app.get("/", (c) =>
  c.json({
    name: "sumbawa-agri-capital-backend",
    status: "ok",
    auth: "supabase-jwks-asymmetric",
  }),
);

app.get("/health", (c) =>
  c.json({ ok: true, time: new Date().toISOString() }),
);

app.route("/api/me", me);

app.notFound((c) => c.json({ error: "not_found" }, 404));
app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "internal_error" }, 500);
});

serve({ fetch: app.fetch, port: env.PORT });
console.log(`Backend listening on http://localhost:${env.PORT}`);
