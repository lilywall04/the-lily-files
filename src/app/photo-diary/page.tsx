import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PhotoGallery from "@/components/gallery/PhotoGallery";
import { getPhotos } from "@/lib/content";

export const metadata: Metadata = {
  title: "Photo Diary | The Lily Files",
};

export default async function PhotoDiaryPage() {
  const photos = await getPhotos();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="Photo Diary"
        eyebrow="Life through my lens"
        description="Photo diary description placeholder."
      />

      <PhotoGallery photos={photos} />

      <p className="mt-16 text-center font-handwritten text-4xl text-burgundy">
        Collecting little moments.
      </p>
    </div>
  );
}
