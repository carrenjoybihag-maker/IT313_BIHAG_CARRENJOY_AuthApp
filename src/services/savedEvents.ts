import { supabase } from "./supabase";
import type { SavedEventRow } from "../types";

export async function getSaved(userId: string): Promise<SavedEventRow[]> {
  const { data, error } = await supabase
    .from("saved_events")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as SavedEventRow[];
}

export async function addSaved(userId: string, eventId: string) {
  const { error } = await supabase
    .from("saved_events")
    .insert({ user_id: userId, event_id: eventId });

  if (error) throw error;
}

export async function removeSaved(userId: string, eventId: string) {
  const { error } = await supabase
    .from("saved_events")
    .delete()
    .eq("user_id", userId)
    .eq("event_id", eventId);

  if (error) throw error;
}
