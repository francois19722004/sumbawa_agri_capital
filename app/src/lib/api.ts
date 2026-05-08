import { supabase } from "./supabase";

const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8787";

/**
 * Authenticated fetch helper. Pulls the current Supabase access token and
 * sends it as a Bearer header. The backend verifies it asymmetrically via
 * the JWKS endpoint, no shared secret involved.
 */
export async function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json");
  if (token) headers.set("authorization", `Bearer ${token}`);

  const url = path.startsWith("http") ? path : `${BACKEND_URL}${path}`;
  return fetch(url, { ...init, headers });
}

export async function apiJson<T = unknown>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await apiFetch(path, init);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  return (await res.json()) as T;
}
