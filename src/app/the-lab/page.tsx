import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import ProjectCard from "@/components/projects/ProjectCard";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Lab | The Lily Files",
  description: "Explore projects and experiments.",
};

export default async function TheLabPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        title="The Lab"
        eyebrow="Behind the screen"
        description="Project portfolio description placeholder."
      />

      {projects.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Experiments in progress."
          description="New projects will appear here."
        />
      )}

      <section className="mt-16 border-y border-gold/40 py-10 text-center">
        <h3 className="font-serif text-3xl">
          Always building something.
        </h3>

        <p className="mt-4 text-muted">
          Additional project information placeholder.
        </p>

        <a
          href="https://github.com/lilywall04"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block border border-burgundy px-6 py-3 text-xs uppercase tracking-widest text-burgundy hover:bg-burgundy hover:text-paper"
        >
          Explore my GitHub
        </a>
      </section>
    </div>
  );
}
