import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PhotoGallery from "@/components/gallery/PhotoGallery";
import { photos } from "@/data/mockData";

export const metadata: Metadata = {
  title: "Photo Diary | The Lily Files",
};

export default function PhotoDiaryPage() {
  const sortedPhotos = [...photos].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="Photo Diary"
        eyebrow="Life through my lens"
        description="Photo diary description placeholder."
      />

      <PhotoGallery photos={sortedPhotos} />

      <p className="mt-16 text-center font-handwritten text-4xl text-burgundy">
        Collecting little moments.
      </p>
    </div>
  );
}
