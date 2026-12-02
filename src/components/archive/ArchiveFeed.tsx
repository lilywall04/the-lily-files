import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { categoryLabels, formatDate } from "@/lib/formatters";
import type { Post } from "@/types";

interface ArchiveFeedProps {
  posts: Post[];
}

export default function ArchiveFeed({
  posts,
}: ArchiveFeedProps) {
  const sortedPosts = posts
    .filter((post) => post.publishedAt !== null)
    .sort(
      (a, b) =>
        new Date(b.publishedAt!).getTime() -
        new Date(a.publishedAt!).getTime()
    );

  const groupedPosts = new Map<
    string,
    Map<string, Post[]>
  >();

  sortedPosts.forEach((post) => {
    if (!post.publishedAt) return;

    const date = new Date(post.publishedAt);

    const year = date.getUTCFullYear().toString();

    const month = new Intl.DateTimeFormat("en-US", {
      month: "long",
      timeZone: "UTC",
    }).format(date);

    if (!groupedPosts.has(year)) {
      groupedPosts.set(year, new Map());
    }

    const months = groupedPosts.get(year)!;

    if (!months.has(month)) {
      months.set(month, []);
    }

    months.get(month)!.push(post);
  });

  if (sortedPosts.length === 0) {
    return (
      <EmptyState
        title="The archives are empty."
        description="Published stories will appear here."
      />
    );
  }

  return (
    <div>
      <p className="mb-10 text-sm text-muted">
        {sortedPosts.length} archived{" "}
        {sortedPosts.length === 1
          ? "story"
          : "stories"}
      </p>

      {Array.from(groupedPosts.entries()).map(
        ([year, months]) => (
          <section key={year} className="mb-12">
            <h2 className="mb-6 border-b border-gold/50 pb-4 font-serif text-5xl text-burgundy">
              {year}
            </h2>

            {Array.from(months.entries()).map(
              ([month, monthPosts]) => (
                <details
                  key={month}
                  open
                  className="mb-5 border border-gold/40"
                >
                  <summary className="cursor-pointer bg-blush/30 px-5 py-4 font-serif text-2xl">
                    {month}

                    <span className="ml-3 font-sans text-xs text-muted">
                      ({monthPosts.length})
                    </span>
                  </summary>

                  <div className="px-5">
                    {monthPosts.map((post) => (
                      <Link
                        key={post.id}
                        href={`/scoop/${post.slug}`}
                        className="group flex items-center justify-between gap-4 border-b border-gold/30 py-5 last:border-b-0"
                      >
                        <div>
                          <p className="text-xs uppercase tracking-widest text-burgundy">
                            {categoryLabels[post.category]}
                          </p>

                          <h3 className="mt-2 font-serif text-xl group-hover:text-burgundy">
                            {post.title}
                          </h3>

                          <p className="mt-2 text-xs text-muted">
                            {formatDate(post.publishedAt)}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={20}
                          className="shrink-0 text-burgundy"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </details>
              )
            )}
          </section>
        )
      )}
    </div>
  );
}