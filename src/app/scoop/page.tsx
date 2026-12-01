import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import BlogFeed from "@/components/blog/BlogFeed";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "The Scoop | The Lily Files",
  description: "Browse all published stories.",
};

export default async function ScoopPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="The Scoop"
        eyebrow="The official unofficial stories"
        description="Page description placeholder."
      />

      <BlogFeed posts={posts} />
    </div>
  );
}