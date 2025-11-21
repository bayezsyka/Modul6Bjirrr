// src/models/usersModel.js
import { supabase } from "../config/supabaseClient.js";

export async function findUserByEmail(email) {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error && error.code !== "PGRST116") throw error;

  return data || null;
}

export async function createUser(email, password_hash) {
  const { data, error } = await supabase
    .from("users")
    .insert([{ email, password_hash }])
    .select()
    .single();

  if (error) throw error;
  return data;
}
