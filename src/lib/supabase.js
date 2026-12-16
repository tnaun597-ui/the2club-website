import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// The landing page should still render if production environment variables
// were not included in the static build. Only waitlist submission needs Supabase.
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { detectSessionInUrl: false, persistSession: false, autoRefreshToken: false }
    })
  : null;

