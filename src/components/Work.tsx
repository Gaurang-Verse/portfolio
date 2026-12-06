import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";
import { PROJECTS } from "@/data/projects";

export function Work() {
  const flagship = PROJECTS.filter((p) => p.group === "flagship");
  const more = PROJECTS.filter((p) => p.group === "more");

  return (
    <Section id="work" eyebrow="§ 01 · Work" title="Selected projects">
      <p className="max-w-2xl text-muted">
        Each project page states the result, how it was
        evaluated and the known limits, with a repository link where the code is public, so you can judge the work without reading the code.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {flagship.map((p, i) => (
          <Reveal key={p.slug} delay={i * 100} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        More projects
      </h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {more.map((p, i) => (
          <Reveal key={p.slug} delay={i * 100} className="h-full">
            <ProjectCard project={p} compact />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
