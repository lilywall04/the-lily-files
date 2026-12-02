import "server-only";

import { createPublicClient } from "@/lib/supabase/public";
import { mapPost } from "@/lib/mappers";
import type { Post, PostCategory } from "@/types";

export async function getPublishedPosts(): Promise<Post[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to load posts: ${error.message}`);
  }

  return data.map(mapPost);
}

export async function getFeaturedPost(): Promise<Post | null> {
  const posts = await getPublishedPosts();

  return posts.find((post) => post.featured)
    ?? posts[0]
    ?? null;
}

export async function getRecentPosts(
  limit = 6
): Promise<Post[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Unable to load recent posts: ${error.message}`);
  }

  return data.map(mapPost);
}

export async function getPostBySlug(
  slug: string
): Promise<Post | null> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load post: ${error.message}`);
  }

  return data ? mapPost(data) : null;
}

export async function getPostsByCategory(
  category: PostCategory
): Promise<Post[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("category", category)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error) {
    throw new Error(`Unable to load category: ${error.message}`);
  }

  return data.map(mapPost);
}