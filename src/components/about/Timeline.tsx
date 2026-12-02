import type { TimelineItem } from "@/types";

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({
  items,
}: TimelineProps) {
  return (
    <ol className="ml-3 border-l border-gold/60">
      {items.map((item) => (
        <li
          key={item.id}
          className="relative pb-10 pl-8 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-burgundy"
          />

          <p className="text-xs uppercase tracking-widest text-burgundy">
            {item.date}
          </p>

          <h3 className="mt-2 font-serif text-2xl">
            {item.title}
          </h3>

          <p className="mt-3 leading-relaxed text-muted">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}