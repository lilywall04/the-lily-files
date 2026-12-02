import { Code2, ArrowUpRight } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

const statusLabels: Record<Project["status"], string> = {
  planned: "Planned",
  "in-progress": "In progress",
  completed: "Completed",
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col border border-gold/40">
      <ImagePlaceholder
        src={project.imageUrl}
        alt={project.title}
        aspectRatio="wide"
      />

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-3 text-xs uppercase tracking-widest text-burgundy">
          {statusLabels[project.status]}
        </p>

        <h3 className="font-serif text-3xl">
          {project.title}
        </h3>

        <p className="mt-4 leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="my-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-gold/50 px-3 py-1 text-xs"
            >
              {technology}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-auto flex flex-wrap gap-5 border-t border-gold/40 pt-5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-burgundy hover:underline"
              >
                <Code2 size={16} />
                Source code
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-burgundy hover:underline"
              >
                Live demo
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
