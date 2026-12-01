import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import { spottedUpdates } from "@/data/mockData";
import { formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Spotted | The Lily Files",
};

export default function SpottedPage() {
  const updates = spottedUpdates
    .filter((update) => update.published)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="Spotted"
        eyebrow="Straight from the source"
        description="Microblog description placeholder."
      />

      <div className="mx-auto max-w-2xl">
        {updates.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="ml-3 border-l border-gold/60">
            {updates.map((update) => (
              <article
                key={update.id}
                className="relative pb-10 pl-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-burgundy"
                />

                <div className="border border-gold/40 p-6">
                  <time
                    dateTime={update.createdAt}
                    className="text-xs uppercase tracking-widest text-burgundy"
                  >
                    {formatDate(update.createdAt)}
                    {" — "}
                    {new Intl.DateTimeFormat("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      timeZone: "America/Chicago",
                    }).format(
                      new Date(update.createdAt)
                    )}
                  </time>

                  <p className="mt-4 whitespace-pre-wrap leading-relaxed">
                    {update.content}
                  </p>

                  <p className="mt-4 font-handwritten text-2xl text-burgundy">
                    xoxo.
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
