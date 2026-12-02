import FeaturedPost from "@/components/blog/FeaturedPost";
import PostCard from "@/components/blog/PostCard";
import Currently from "@/components/home/Currently";
import SpottedFeed from "@/components/home/SpottedFeed";
import SectionHeading from "@/components/ui/SectionHeading";

import {
  getFeaturedPost,
  getRecentPosts,
} from "@/lib/posts";

import {
  getCurrentStatus,
  getSpottedUpdates,
  getSiteSettings,
} from "@/lib/content";

export default async function Home() {
  const [
    featuredPost,
    recentPosts,
    currentStatus,
    spottedUpdates,
    settings,
  ] = await Promise.all([
    getFeaturedPost(),
    getRecentPosts(7),
    getCurrentStatus(),
    getSpottedUpdates(),
    getSiteSettings(),
  ]);

  const otherPosts = recentPosts
    .filter((post) => post.id !== featuredPost?.id)
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Featured article and sidebar */}
      <section
        aria-label="Featured content"
        className="grid gap-10 lg:grid-cols-[2fr_1fr]"
      >
        <div>
          {featuredPost ? (
            <FeaturedPost post={featuredPost} />
          ) : (
            <p>No featured articles yet.</p>
          )}
        </div>

        <aside className="space-y-10">
          <Currently
            items={currentStatus}
            imageUrl={settings.editor_photo || null}
          />

          <SpottedFeed
            updates={spottedUpdates}
            limit={3}
          />
        </aside>
      </section>

      {/* Recent blog posts */}
      <section className="mt-16">
        <SectionHeading
          title="Previously, on my life..."
          subtitle="The latest stories"
          href="/scoop"
          linkText="All stories"
        />

        {otherPosts.length > 0 ? (
          <div className="grid gap-x-8 gap-y-10
            sm:grid-cols-2 lg:grid-cols-3"
          >
            {otherPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted">
            No recent stories yet.
          </p>
        )}
      </section>

      {/* Closing section */}
      <section className="mt-16 border-y border-gold/50
        py-12 text-center"
      >
        <p className="text-xs uppercase tracking-[0.3em]
          text-burgundy"
        >
          More to come
        </p>

        <h2 className="mt-4 font-serif text-4xl italic">
          Stay tuned.
        </h2>

        <p className="mt-4 font-handwritten
          text-4xl text-burgundy"
        >
          xoxo, Lily.
        </p>
      </section>

    </div>
  );
}
