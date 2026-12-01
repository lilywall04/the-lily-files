import Link from "next/link";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { Obsession } from "@/types";

export default function ObsessionCard({
  obsession,
}: {
  obsession: Obsession;
}) {
  const content = (
    <>
      <ImagePlaceholder
        src={obsession.imageUrl}
        alt={obsession.title}
        aspectRatio="square"
      />
      <p className="mt-4 text-xs uppercase tracking-widest text-burgundy">
        {obsession.category}
      </p>
      <h2 className="mt-2 font-serif text-2xl">{obsession.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {obsession.description}
      </p>
    </>
  );

  return (
    <article className="border-b border-ink/20 pb-6">
      {obsession.link ? (
        <Link
          href={obsession.link}
          target="_blank"
          rel="noreferrer"
          className="block hover:text-burgundy"
        >
          {content}
        </Link>
      ) : (
        content
      )}
    </article>
  );
}
