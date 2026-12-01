import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ArchiveFeed from "@/components/archive/ArchiveFeed";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Archive | The Lily Files",
};

export default async function ArchivePage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="The Archives"
        eyebrow="Nothing stays a secret forever"
        description="Archive description placeholder."
      />

      <div className="mx-auto max-w-3xl">
        <ArchiveFeed posts={posts} />
      </div>
    </div>
  );
}
