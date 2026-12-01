import Link from "next/link";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import type { Project } from "@/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border border-gold/50 p-5">
      <ImagePlaceholder
        src={project.imageUrl}
        alt={project.title}
        aspectRatio="landscape"
      />
      <div className="pt-5">
        <p className="text-xs uppercase tracking-widest text-burgundy">
          {project.status.replace("-", " ")}
        </p>
        <h2 className="mt-2 font-serif text-2xl">{project.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="bg-blush px-2 py-1 text-xs text-ink"
            >
              {technology}
            </li>
          ))}
        </ul>
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-5 flex gap-4 text-xs uppercase tracking-widest text-burgundy">
            {project.liveUrl && (
              <Link href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit project
              </Link>
            )}
            {project.githubUrl && (
              <Link href={project.githubUrl} target="_blank" rel="noreferrer">
                Source
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
