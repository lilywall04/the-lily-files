import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  src?: string | null;
  alt?: string;
  aspectRatio?: "square" | "landscape" | "portrait" | "wide";
  className?: string;
}

const aspectRatios = {
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  wide: "aspect-video",
};

export default function ImagePlaceholder({
  src,
  alt = "",
  aspectRatio = "landscape",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden bg-blush
        ${aspectRatios[aspectRatio]} ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full flex-col items-center
            justify-center gap-3 text-burgundy/50"
        >
          <ImageIcon size={32} strokeWidth={1} />

          <span className="text-[10px] uppercase tracking-widest">
            Image Placeholder
          </span>
        </div>
      )}
    </div>
  );
}
