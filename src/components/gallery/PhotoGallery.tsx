import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { formatDate } from "@/lib/posts";
import type { Photo } from "@/types";

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) {
    return (
      <p className="text-sm text-muted">
        No photos in the diary yet. Stay tuned.
      </p>
    );
  }

  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {photos.map((photo) => (
        <figure key={photo.id} className="mb-6 break-inside-avoid">
          <ImagePlaceholder
            src={photo.imageUrl}
            alt={photo.alt || photo.caption}
            aspectRatio="portrait"
          />
          <figcaption className="pt-3">
            <p className="font-serif text-lg">{photo.caption}</p>
            <time
              dateTime={photo.createdAt}
              className="mt-1 block text-xs text-muted"
            >
              {formatDate(photo.createdAt)}
            </time>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
