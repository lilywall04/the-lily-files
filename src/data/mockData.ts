import type {
  Post,
  SpottedUpdate,
  CurrentStatus,
  Photo,
  Project,
  Obsession,
  TimelineItem,
} from "@/types";

export const posts: Post[] = [
  {
    id: "1",
    slug: "placeholder-featured-post",
    title: "Featured Article Placeholder",
    excerpt:
      "This is a placeholder for the featured article description.",
    content:
      "Placeholder content for the featured article.",
    category: "life",
    coverImage: null,
    imageAlt: "",
    publishedAt: "2026-12-01T12:00:00Z",
    updatedAt: "2026-12-01T12:00:00Z",
    status: "published",
    featured: true,
    tags: ["placeholder"],
  },
  ...Array.from({ length: 6 }, (_, index): Post => ({
    id: String(index + 2),
    slug: `placeholder-post-${index + 1}`,
    title: `Blog Post Placeholder ${index + 1}`,
    excerpt:
      "A short preview of the blog post will appear here.",
    content:
      "The full blog post content will appear here.",
    category: (
      ["life", "tech", "opinions", "photo-diary", "obsessions"] as const
    )[index % 5],
    coverImage: null,
    imageAlt: "",
    publishedAt: new Date(
      Date.UTC(2026, 10, 30 - index)
    ).toISOString(),
    updatedAt: "2026-12-01T12:00:00Z",
    status: "published",
    featured: false,
    tags: ["placeholder"],
  })),
];

export const spottedUpdates: SpottedUpdate[] =
  Array.from({ length: 4 }, (_, index) => ({
    id: String(index + 1),
    content: `Short update placeholder ${index + 1}.`,
    createdAt: new Date(
      Date.UTC(2026, 11, 1, 12 - index)
    ).toISOString(),
    published: true,
  }));

export const currentStatus: CurrentStatus[] = [
  { label: "Current era", value: "Placeholder" },
  { label: "Mood", value: "Placeholder" },
  { label: "Listening to", value: "Placeholder" },
  { label: "Watching", value: "Placeholder" },
  { label: "Reading", value: "Placeholder" },
  { label: "Working on", value: "Placeholder" },
];

export const photos: Photo[] = Array.from(
  { length: 6 },
  (_, index) => ({
    id: String(index + 1),
    imageUrl: null,
    alt: "",
    caption: `Photo caption ${index + 1}`,
    createdAt: "2026-12-01T12:00:00Z",
  })
);

export const projects: Project[] = Array.from(
  { length: 3 },
  (_, index) => ({
    id: String(index + 1),
    title: `Project Placeholder ${index + 1}`,
    description: "Project description goes here.",
    imageUrl: null,
    technologies: ["React", "TypeScript"],
    status: "in-progress",
    githubUrl: null,
    liveUrl: null,
  })
);

export const obsessions: Obsession[] = Array.from(
  { length: 4 },
  (_, index) => ({
    id: String(index + 1),
    title: `Favorite Placeholder ${index + 1}`,
    description: "Description goes here.",
    category: "Lifestyle",
    imageUrl: null,
    link: null,
  })
);

export const timeline: TimelineItem[] = [
  {
    id: "timeline-1",
    date: "2026",
    title: "Milestone placeholder 1",
    description: "Milestone description placeholder.",
  },
  {
    id: "timeline-2",
    date: "2025",
    title: "Milestone placeholder 2",
    description: "Milestone description placeholder.",
  },
  {
    id: "timeline-3",
    date: "2024",
    title: "Milestone placeholder 3",
    description: "Milestone description placeholder.",
  },
  {
    id: "timeline-4",
    date: "2023",
    title: "Milestone placeholder 4",
    description: "Milestone description placeholder.",
  },
];
