import Link from "next/link";
import { ResumeProject } from "@/data/resume";
import { TagList } from "./TagList";

type ProjectCardProps = {
  project: ResumeProject;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className="card p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{project.type}</p>
      <h3 className="mt-2 text-lg font-semibold text-slate-900">{project.title}</h3>
      <p className="mt-2 text-slate-600">{project.oneLiner}</p>
      <p className="mt-3 text-sm text-slate-500">{project.location} · {project.date}</p>
      {featured && project.outcomes ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {project.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4">
        <TagList tags={project.tags} />
      </div>
      <div className="mt-5 flex gap-4 text-sm font-medium">
        {(project.links ?? []).map((link) => (
          <Link key={link.href} href={link.href} className="text-accent hover:underline">
            {link.label}
          </Link>
        ))}
      </div>
    </article>
  );
}
