import type { Role } from "@/types/search";
import { LocalFamilyChannel } from "./broadcastChannel";
import { createSupabaseChannel } from "./supabaseChannel";
import type { FamilyChannel } from "./types";

export type { FamilyChannel } from "./types";

export function createFamilyChannel(role: Role): FamilyChannel {
  return import.meta.env.VITE_CHANNEL === "supabase"
    ? createSupabaseChannel(role)
    : new LocalFamilyChannel(role);
}
