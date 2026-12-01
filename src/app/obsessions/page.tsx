import ObsessionCard from "@/components/obsessions/ObsessionCard";
import PageHeader from "@/components/ui/PageHeader";
import { obsessions } from "@/data/mockData";
import EmptyState from "@/components/ui/EmptyState";

export default function ObsessionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <PageHeader
        title="Obsessions"
        description="Current favorites, little discoveries, and things I keep coming back to."
      />
      {obsessions.length === 0 ? (
        <EmptyState
          title="No favorites filed yet"
          description="I’ll add new finds here as they come along."
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {obsessions.map((obsession) => (
            <ObsessionCard key={obsession.id} obsession={obsession} />
          ))}
        </div>
      )}
    </div>
  );
}
