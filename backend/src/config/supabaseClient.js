import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

// Pakai SERVICE_ROLE kalau ada, kalau tidak fallback ke ANON
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase environment variables are not set. Pastikan SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY / SUPABASE_ANON_KEY ada di .env backend."
  );
}

// Client Supabase untuk backend Express
export const supabase = createClient(supabaseUrl, supabaseKey);
