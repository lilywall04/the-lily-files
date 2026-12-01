import ProjectCard from "@/components/projects/ProjectCard";
import PageHeader from "@/components/ui/PageHeader";
import { projects } from "@/data/mockData";
import EmptyState from "@/components/ui/EmptyState";

export default function TheLabPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <PageHeader
        title="The Lab"
        description="Things I’m making, learning, and experimenting with."
      />
      {projects.length === 0 ? (
        <EmptyState
          title="The lab is quiet"
          description="New projects are in the works. Check back soon."
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
