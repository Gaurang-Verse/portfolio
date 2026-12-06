import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-link group flex h-full flex-col rounded-2xl border border-rule bg-paper-2 p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{project.kind}</p>
        <ArrowUpRight
          size={20}
          aria-hidden
          className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>

      <h3
        className={`mt-4 font-serif leading-tight tracking-tight ${compact ? "text-xl" : "text-2xl"}`}
      >
        {project.name}
      </h3>
      <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">
        {compact ? project.tagline : project.summary}
      </p>

      <dl
        className={`mt-6 grid gap-3 border-t border-rule pt-5 ${compact ? "grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" : "grid-cols-3"}`}
      >
        {project.metrics.map((m) => (
          <div key={m.label}>
            <dt className="sr-only">{m.label}</dt>
            <dd className="font-mono text-lg text-accent">{m.value}</dd>
            <p className="mt-1 text-[0.72rem] leading-snug text-muted" aria-hidden>
              {m.label}
            </p>
          </div>
        ))}
      </dl>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 5).map((t) => (
          <li key={t} className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-muted">
            {t}
          </li>
        ))}
        {project.stack.length > 5 ? (
          <li className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-muted">
            +{project.stack.length - 5}
          </li>
        ) : null}
      </ul>
    </Link>
  );
}
