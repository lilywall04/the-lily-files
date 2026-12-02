import { formatDate } from "@/lib/formatters";
import SectionHeading from "@/components/ui/SectionHeading";
import type { SpottedUpdate } from "@/types";

interface SpottedFeedProps {
  updates: SpottedUpdate[];
  limit?: number;
}

export default function SpottedFeed({
  updates,
  limit,
}: SpottedFeedProps) {
  const visibleUpdates = updates
    .filter((update) => update.published)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, limit ?? updates.length);

  return (
    <section>
      <SectionHeading
        title="Spotted"
        subtitle="Little updates"
        href="/spotted"
      />

      {visibleUpdates.length === 0 && (
        <p className="text-sm text-muted">
          No updates yet. Stay tuned.
        </p>
      )}

      <div className="divide-y divide-gold/30">
        {visibleUpdates.map((update) => (
          <article key={update.id} className="py-5">
            <time
              dateTime={update.createdAt}
              className="text-[10px] uppercase
                tracking-widest text-burgundy"
            >
              {formatDate(update.createdAt)}
            </time>

            <p className="mt-2 text-sm leading-relaxed">
              {update.content}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
