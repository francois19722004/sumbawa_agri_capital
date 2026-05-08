import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env } from "./env";

let admin: SupabaseClient | null = null;

/**
 * Returns a Supabase client authenticated with the secret API key.
 * Used for privileged backend operations (listing users, inviting,
 * RLS-bypassing queries). Must never be exposed to the browser.
 */
export function getAdminClient(): SupabaseClient {
  if (!env.SUPABASE_SECRET_KEY) {
    throw new Error(
      "SUPABASE_SECRET_KEY is not configured. Set it in backend/.env to use admin features.",
    );
  }
  if (!admin) {
    admin = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }
  return admin;
}
