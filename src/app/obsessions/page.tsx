import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ObsessionFeed from "@/components/obsessions/ObsessionFeed";
import { getObsessions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Obsessions | The Lily Files",
};

export default async function ObsessionsPage() {
  const obsessions = await getObsessions();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="Obsessions"
        eyebrow="Currently can't live without"
        description="Favorite things description placeholder."
      />

      <ObsessionFeed obsessions={obsessions} />

      <section className="mt-12 border-t border-gold/40 py-10 text-center">
        <p className="font-handwritten text-3xl text-burgundy">
          Always finding something new to love.
        </p>
      </section>
    </div>
  );
}
