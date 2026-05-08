import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  // eslint-disable-next-line no-console
  console.warn(
    "[supabase] VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY is missing. " +
      "Auth will not function until app/.env.local is filled in.",
  );
}

/**
 * Browser Supabase client. Uses the publishable key (sb_publishable_...).
 * The legacy anon key is not used. JWTs are signed asymmetrically by Supabase
 * and verified by the backend via the JWKS endpoint.
 */
export const supabase = createClient(
  url ?? "https://placeholder.supabase.co",
  publishableKey ?? "sb_publishable_placeholder",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: "pkce",
    },
  },
);

export const isSupabaseConfigured = Boolean(url && publishableKey);
