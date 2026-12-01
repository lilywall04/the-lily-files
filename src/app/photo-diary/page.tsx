import PhotoGallery from "@/components/gallery/PhotoGallery";
import PageHeader from "@/components/ui/PageHeader";
import { photos } from "@/data/mockData";

export default function PhotoDiaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <PageHeader
        title="Photo Diary"
        description="A few snapshots and little moments worth keeping."
      />
      <PhotoGallery photos={photos} />
    </div>
  );
}
