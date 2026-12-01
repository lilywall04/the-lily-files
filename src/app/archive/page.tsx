import BlogFeed from "@/components/blog/BlogFeed";
import PageHeader from "@/components/ui/PageHeader";
import { getPublishedPosts } from "@/lib/posts";

export default async function ArchivePage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <PageHeader
        title="The Archive"
        description="Every published story, all in one place."
      />
      <BlogFeed posts={posts} />
    </div>
  );
}
