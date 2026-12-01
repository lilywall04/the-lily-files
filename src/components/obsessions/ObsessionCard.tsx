import { ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { Obsession } from "@/types";

interface ObsessionCardProps {
  obsession: Obsession;
}

export default function ObsessionCard({
  obsession,
}: ObsessionCardProps) {
  return (
    <article className="flex h-full flex-col">
      <ImagePlaceholder
        src={obsession.imageUrl}
        alt={obsession.title}
        aspectRatio="portrait"
      />

      <div className="flex flex-1 flex-col py-5">
        <p className="text-xs uppercase tracking-widest text-burgundy">
          {obsession.category}
        </p>

        <h3 className="mt-2 font-serif text-2xl">
          {obsession.title}
        </h3>

        <p className="mb-5 mt-3 text-sm leading-relaxed text-muted">
          {obsession.description}
        </p>

        {obsession.link && (
          <a
            href={obsession.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 text-xs uppercase tracking-widest text-burgundy hover:underline"
          >
            Explore more
            <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}
