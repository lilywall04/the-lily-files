import "server-only";

import { createPublicClient } from "@/lib/supabase/public";

import {
  mapSpottedUpdate,
  mapProject,
  mapPhoto,
  mapObsession,
  mapCurrentStatus,
  mapTimelineItem,
} from "@/lib/mappers";

export async function getSpottedUpdates() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("spotted_updates")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data.map(mapSpottedUpdate);
}

export async function getProjects() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);

  return data.map(mapProject);
}

export async function getPhotos() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data.map(mapPhoto);
}

export async function getObsessions() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("obsessions")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);

  return data.map(mapObsession);
}

export async function getCurrentStatus() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("current_status")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);

  return data.map(mapCurrentStatus);
}

export async function getTimeline() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("timeline")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);

  return data.map(mapTimelineItem);
}

export async function getSiteSettings(): Promise<
  Record<string, string>
> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("site_settings")
    .select("key, value")
    .eq("published", true);

  if (error) throw new Error(error.message);

  return Object.fromEntries(
    data.map((setting) => [
      setting.key,
      setting.value,
    ])
  );
}