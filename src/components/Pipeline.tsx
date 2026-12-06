import { Reveal } from "./Reveal";

type Step = { label: string; detail?: string };

/** A numbered pipeline. Steps read left to right, top to bottom, and fade in in order. */
export function Pipeline({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <Reveal>
      <ol
        aria-label={label}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
      >
        {steps.map((s, i) => (
          <li
            key={s.label}
            className="step relative rounded-xl border border-rule bg-paper-2/70 p-4"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-1 text-[0.95rem] font-medium leading-snug">{s.label}</p>
            {s.detail ? <p className="mt-1 text-xs leading-snug text-muted">{s.detail}</p> : null}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
