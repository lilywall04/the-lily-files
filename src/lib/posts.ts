import { posts } from "@/data/mockData";
import type { PostCategory } from "@/types";

export const categoryLabels: Record<PostCategory, string> = {
  life: "Life Lately",
  tech: "The Lab",
  opinions: "Opinions",
  "photo-diary": "Photo Diary",
  obsessions: "Obsessions",
};

export async function getPublishedPosts() {
  return posts
    .filter(
      (post) =>
        post.status === "published" &&
        post.publishedAt !== null
    )
    .sort(
      (a, b) =>
        new Date(b.publishedAt!).getTime() -
        new Date(a.publishedAt!).getTime()
    );
}

export async function getFeaturedPost() {
  const published = await getPublishedPosts();

  return (
    published.find((post) => post.featured) ??
    published[0] ??
    null
  );
}

export async function getRecentPosts(limit = 6) {
  const published = await getPublishedPosts();

  return published.slice(0, limit);
}

export async function getPostBySlug(slug: string) {
  const published = await getPublishedPosts();

  return published.find((post) => post.slug === slug);
}

export async function getPostsByCategory(
  category: PostCategory
) {
  const published = await getPublishedPosts();

  return published.filter(
    (post) => post.category === category
  );
}

export function formatDate(date: string | null) {
  if (!date) return "Unpublished";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}