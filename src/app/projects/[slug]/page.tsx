import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Ledger, LedgerRow } from "@/components/LedgerRow";
import { Pipeline } from "@/components/Pipeline";
import { ResultsTable } from "@/components/ResultsTable";
import { PROJECTS, getProject } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = `${project.tagline} ${project.summary}`;
  return {
    title: project.name,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.name} | Gaurang Kumbhar`,
      description,
    },
  };
}

function Block({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-rule py-12 sm:py-16" aria-label={title}>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-2xl tracking-tight sm:text-3xl">{title}</h2>
      </Reveal>
      <Reveal className="mt-6" delay={100}>
        {children}
      </Reveal>
    </section>
  );
}

function List({ items, tone }: { items: string[]; tone: "warn" | "accent" }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed">
          <span
            aria-hidden
            className={`mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full ${tone === "warn" ? "bg-warn" : "bg-accent"}`}
          />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

// Everything on this page depends on the slug, so there is no shared shell to prefetch.
// Allowing the route to block keeps a real 404 status for unknown slugs.

// Everything on this page depends on the slug, so there is no shared shell to prefetch.
// Allowing this one route to block avoids Next's "URL data outside Suspense" dev error.
export const instant = false;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main>
      <Container className="max-w-4xl pb-8 pt-10 sm:pt-14">
        <Link
          href="/#work"
          className="link-draw inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <ArrowLeft size={16} aria-hidden /> All projects
        </Link>

        <p className="fade-up mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          {project.kind} · {project.year}
        </p>
        <h1
          className="fade-up mt-3 font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl"
          style={{ "--d": "80ms" } as React.CSSProperties}
        >
          {project.name}
        </h1>
        <p
          className="fade-up mt-5 max-w-2xl text-lg text-muted"
          style={{ "--d": "160ms" } as React.CSSProperties}
        >
          {project.tagline}
        </p>

        <div
          className="fade-up mt-8 flex flex-wrap gap-3"
          style={{ "--d": "240ms" } as React.CSSProperties}
        >
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View the repository <ArrowUpRight size={17} aria-hidden className="nudge-up" />
            </a>
          ) : (
            <p className="inline-flex items-center rounded-full border border-rule px-4 py-2 font-mono text-xs text-muted">
              Code not public yet
            </p>
          )}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">
              Live demo <ArrowUpRight size={17} aria-hidden className="nudge-up" />
            </a>
          ) : null}
        </div>

        <dl
          className="fade-up mt-12 grid grid-cols-1 gap-6 rounded-2xl border border-rule bg-paper-2 p-6 sm:grid-cols-3"
          style={{ "--d": "340ms" } as React.CSSProperties}
        >
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dd className="order-2 font-serif text-4xl tracking-tight text-accent">{m.value}</dd>
              <dt className="mt-1 text-sm text-muted">{m.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Evidence ledger
            </p>
            <div className="mt-4">
              <Ledger>
                <LedgerRow kind="result">{project.ledger.result}</LedgerRow>
                <LedgerRow kind="evaluation">{project.ledger.evaluation}</LedgerRow>
                <LedgerRow kind="limits">{project.ledger.limits}</LedgerRow>
              </Ledger>
            </div>
          </Reveal>
        </div>

        <Block eyebrow="The problem" title="What it solves and why it matters">
          <div className="max-w-2xl space-y-4 text-lg">
            <p>{project.problem}</p>
            <p className="text-muted">{project.why}</p>
          </div>
        </Block>

        <Block eyebrow="My contribution" title="What I built">
          <p className="max-w-2xl text-lg">{project.contribution}</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-accent px-3 py-1 text-sm text-accent">
                {t}
              </li>
            ))}
          </ul>
        </Block>

        <Block eyebrow="Data" title="Where the data comes from">
          <dl className="max-w-2xl divide-y divide-rule border-y border-rule">
            <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Source</dt>
              <dd>{project.data.source}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Detail</dt>
              <dd>{project.data.detail}</dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Licence</dt>
              <dd>{project.data.license}</dd>
            </div>
          </dl>
        </Block>

        <Block eyebrow="Architecture" title="How the system fits together">
          <Pipeline steps={project.architecture} label={`${project.name} pipeline`} />
        </Block>

        <Block eyebrow="Methodology" title="How it was built">
          <ol className="max-w-2xl space-y-7">
            {project.methodology.map((m, i) => (
              <li key={m.title} className="grid grid-cols-[2.2rem_1fr] gap-3">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-medium">{m.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{m.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Block>

        <Block eyebrow="Evaluation and results" title="What was measured">
          <ResultsTable table={project.results.table} />
          <div className="mt-6 max-w-2xl">
            <List items={project.results.notes} tone="accent" />
          </div>
          {project.results.extraTables?.map((tb) => (
            <div key={tb.caption} className="mt-10">
              <ResultsTable table={tb} />
            </div>
          ))}
        </Block>

        {project.lessons.length > 0 ? (
          <Block eyebrow="What went wrong" title="Problems I found and fixed">
            <div className="grid gap-5 md:grid-cols-2">
              {project.lessons.map((l) => (
                <div key={l.title} className="rounded-xl border border-rule p-5">
                  <h3 className="font-medium">{l.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{l.body}</p>
                </div>
              ))}
            </div>
          </Block>
        ) : null}

        <Block eyebrow="Limits and next steps" title="What it does not show yet">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-warn">Known limits</h3>
              <div className="mt-4">
                <List items={project.limitations} tone="warn" />
              </div>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Future improvements</h3>
              <div className="mt-4">
                <List items={project.future} tone="accent" />
              </div>
            </div>
          </div>
        </Block>

        <div className="border-t border-rule pt-10">
          <Link
            href={`/projects/${next.slug}`}
            className="card-link group flex items-center justify-between gap-6 rounded-2xl border border-rule bg-paper-2 p-6"
          >
            <span>
              <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                Next project
              </span>
              <span className="mt-1 block font-serif text-xl">{next.name}</span>
            </span>
            <ArrowRight
              size={22}
              aria-hidden
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
            />
          </Link>
        </div>
      </Container>
    </main>
  );
}
