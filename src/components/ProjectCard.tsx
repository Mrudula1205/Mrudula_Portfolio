import type { ProjectItem } from "@/data/portfolio";

type ProjectCardProps = {
  project: ProjectItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(20,20,20,0.45)] transition duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(10,22,36,0.58)]">
      <h3 className="text-xl font-semibold text-[var(--color-ink)]">{project.title}</h3>
      <p className="mt-3 text-sm leading-6 text-[var(--color-ink-soft)]">{project.description}</p>
      <p className="mt-4 rounded-lg bg-[var(--color-card)] px-3 py-2 text-sm font-medium text-[var(--color-ink)]">
        {project.impact}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech} className="rounded-full border border-black/10 px-3 py-1 text-xs text-[var(--color-ink-soft)]">
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex gap-4 text-sm">
        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--color-accent)] transition duration-300 ease-out group-hover:opacity-80"
          >
            Live Demo
          </a>
        ) : null}
        {project.links.repo ? (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--color-ink)] underline decoration-black/20 underline-offset-4"
          >
            Source
          </a>
        ) : null}
      </div>
    </article>
  );
}
