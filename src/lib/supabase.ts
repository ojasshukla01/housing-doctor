import { createClient } from "@supabase/supabase-js";

// This client uses the service role key and should ONLY be used in
// server-side code (API routes, server actions). Never import this
// in client components.
export function createServerSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing Supabase environment variables. " +
        "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local."
    );
  }

  return createClient(url, key, {
    auth: {
      // Disable auto-refresh — this client is used only for one-shot
      // API route calls, not for user session management.
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
