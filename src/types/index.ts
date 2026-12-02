export type PostCategory =
  | "life"
  | "tech"
  | "opinions"
  | "photo-diary"
  | "obsessions";

export type PostStatus = "draft" | "published";

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: PostCategory;
  coverImage: string | null;
  imageAlt: string;
  publishedAt: string | null;
  updatedAt: string;
  status: PostStatus;
  featured: boolean;
  tags: string[];
}

export interface SpottedUpdate {
  id: string;
  content: string;
  createdAt: string;
  published: boolean;
}

export interface CurrentStatus {
  label: string;
  value: string;
}

export interface Photo {
  id: string;
  imageUrl: string | null;
  alt: string;
  caption: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  technologies: string[];
  status: "planned" | "in-progress" | "completed";
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface Obsession {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string | null;
  link: string | null;
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
}