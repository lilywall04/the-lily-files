import type { PostCategory } from "@/types";

export const categoryLabels: Record<PostCategory, string> = {
  life: "Life Lately",
  tech: "The Lab",
  opinions: "Opinions",
  "photo-diary": "Photo Diary",
  obsessions: "Obsessions",
};

export function formatDate(date: string | null) {
  if (!date) return "Unpublished";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}