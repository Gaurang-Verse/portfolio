import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { SKILL_GROUPS, type Evidence } from "@/data/skills";

const CHIP: Record<Evidence, string> = {
  public: "bg-accent text-accent-ink border-accent",
  applied: "border-accent text-accent bg-transparent",
  working: "border-dashed border-muted/60 text-muted bg-transparent",
};

const LEGEND: { kind: Evidence; label: string }[] = [
  { kind: "public", label: "Used in a public GitHub project" },
  { kind: "applied", label: "Used in MSc research or an internship" },
  { kind: "working", label: "Working knowledge or coursework" },
];

function Chip({ kind, children }: { kind: Evidence; children: string }) {
  return (
    <li
      className={`rounded-full border px-3 py-1 text-[0.82rem] leading-snug transition-transform duration-300 hover:-translate-y-0.5 ${CHIP[kind]}`}
    >
      {children}
    </li>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="§ 04 · Skills" title="Skills, grouped by the evidence behind them">
      <p className="max-w-2xl text-muted">
        There are no percentage bars here. Each skill is marked by where I have
        actually used it, so you can check the claim against the code.
      </p>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" aria-label="Legend">
        {LEGEND.map((l) => (
          <li key={l.kind} className="flex items-center gap-2 text-sm">
            <span className={`inline-block h-3.5 w-6 rounded-full border ${CHIP[l.kind]}`} aria-hidden />
            {l.label}
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 90}>
            <h3 className="font-serif text-xl">{g.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.skills.map((sk) => (
                <Chip key={sk.name} kind={sk.evidence}>
                  {sk.name}
                </Chip>
              ))}
            </ul>
            {g.note ? <p className="mt-3 text-sm text-muted">{g.note}</p> : null}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
