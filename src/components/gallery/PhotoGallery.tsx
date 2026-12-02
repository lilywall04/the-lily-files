"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import EmptyState from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/formatters";
import type { Photo } from "@/types";

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({
  photos,
}: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const selectedPhoto =
    selectedIndex !== null
      ? photos[selectedIndex]
      : null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    }

    if (selectedIndex === null && dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  function closePhoto() {
    setSelectedIndex(null);
  }

  function previousPhoto() {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );
  }

  function nextPhoto() {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + 1) % photos.length
    );
  }

  if (photos.length === 0) {
    return (
      <EmptyState
        title="No snapshots yet."
        description="New memories will appear here."
      />
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Expand photo: ${photo.caption || photo.alt}`}
            className="group border border-gold/30 bg-white p-3 text-left shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative">
              <ImagePlaceholder
                src={photo.imageUrl}
                alt={photo.alt}
                aspectRatio="square"
              />

              <span className="absolute right-3 top-3 bg-paper p-2 text-burgundy">
                <Maximize2
                  size={16}
                  aria-hidden="true"
                />
              </span>
            </div>

            <div className="px-3 pb-4 pt-5 text-center">
              <p className="font-handwritten text-2xl text-ink">
                {photo.caption}
              </p>

              <p className="mt-2 text-xs text-muted">
                {formatDate(photo.createdAt)}
              </p>
            </div>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Expanded photo gallery"
        onClose={closePhoto}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            previousPhoto();
          }

          if (event.key === "ArrowRight") {
            nextPhoto();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closePhoto();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[90vw] max-w-3xl overflow-y-auto border border-gold bg-paper p-0 text-ink backdrop:bg-black/80"
      >
        {selectedPhoto && (
          <div className="p-5 md:p-8">
            <div className="mb-5 flex items-center justify-between">
              <p
                aria-live="polite"
                className="text-xs uppercase tracking-widest text-muted"
              >
                Photo {(selectedIndex ?? 0) + 1} of{" "}
                {photos.length}
              </p>

              <button
                type="button"
                onClick={closePhoto}
                aria-label="Close photo"
                className="p-2 text-burgundy hover:bg-blush"
              >
                <X size={24} />
              </button>
            </div>

            <ImagePlaceholder
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.alt}
              aspectRatio="landscape"
            />

            <p className="mt-5 text-center font-handwritten text-3xl">
              {selectedPhoto.caption}
            </p>

            <p className="mt-2 text-center text-xs text-muted">
              {formatDate(selectedPhoto.createdAt)}
            </p>

            <div className="mt-6 flex justify-between">
              <button
                type="button"
                onClick={previousPhoto}
                disabled={photos.length <= 1}
                className="inline-flex items-center gap-2 border border-gold/50 px-4 py-3 text-sm disabled:opacity-40"
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <button
                type="button"
                onClick={nextPhoto}
                disabled={photos.length <= 1}
                className="inline-flex items-center gap-2 border border-gold/50 px-4 py-3 text-sm disabled:opacity-40"
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}