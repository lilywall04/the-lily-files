import type { Database } from "@/types/database";

import type {
  Post,
  SpottedUpdate,
  Project,
  Photo,
  Obsession,
  CurrentStatus,
  TimelineItem,
} from "@/types";

type Tables = Database["public"]["Tables"];

export function mapPost(
  row: Tables["posts"]["Row"]
): Post {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category as Post["category"],
    coverImage: row.cover_image,
    imageAlt: row.image_alt,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    status: row.status as Post["status"],
    featured: row.featured,
    tags: row.tags,
  };
}

export function mapSpottedUpdate(
  row: Tables["spotted_updates"]["Row"]
): SpottedUpdate {
  return {
    id: row.id,
    content: row.content,
    createdAt: row.created_at,
    published: row.published,
  };
}

export function mapProject(
  row: Tables["projects"]["Row"]
): Project {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    imageUrl: row.image_url,
    technologies: row.technologies,
    status: row.status as Project["status"],
    githubUrl: row.github_url,
    liveUrl: row.live_url,
  };
}

export function mapPhoto(
  row: Tables["photos"]["Row"]
): Photo {
  return {
    id: row.id,
    imageUrl: row.image_url,
    alt: row.alt,
    caption: row.caption,
    createdAt: row.created_at,
  };
}

export function mapObsession(
  row: Tables["obsessions"]["Row"]
): Obsession {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    imageUrl: row.image_url,
    link: row.link,
  };
}

export function mapCurrentStatus(
  row: Tables["current_status"]["Row"]
): CurrentStatus {
  return {
    label: row.label,
    value: row.value,
  };
}

export function mapTimelineItem(
  row: Tables["timeline"]["Row"]
): TimelineItem {
  return {
    id: row.id,
    date: row.date,
    title: row.title,
    description: row.description,
  };
}