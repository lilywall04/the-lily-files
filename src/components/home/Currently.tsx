import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { CurrentStatus } from "@/types";

interface CurrentlyProps {
  items: CurrentStatus[];
  imageUrl?: string | null;
}

export default function Currently({
  items,
  imageUrl,
}: CurrentlyProps) {
  return (
    <section className="border border-gold/60 p-5">
      <p className="text-center text-[10px] uppercase
        tracking-[0.25em] text-burgundy"
      >
        A little behind the scenes
      </p>

      <h2 className="my-4 text-center font-serif
        text-3xl italic"
      >
        Editor&apos;s Notes
      </h2>

      <ImagePlaceholder
        src={imageUrl}
        aspectRatio="square"
      />

      <dl className="mt-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="border-b border-gold/30 py-3
              last:border-0"
          >
            <dt className="text-[10px] uppercase
              tracking-widest text-burgundy"
            >
              {item.label}
            </dt>

            <dd className="mt-1 text-sm">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-center font-handwritten
        text-3xl text-burgundy"
      >
        xoxo, Lily.
      </p>
    </section>
  );
}
