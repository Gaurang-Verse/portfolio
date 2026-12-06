import type { ReactNode } from "react";

type Kind = "result" | "evaluation" | "limits";

const LABEL: Record<Kind, string> = {
  result: "Result",
  evaluation: "How it was evaluated",
  limits: "Known limits",
};

const TONE: Record<Kind, string> = {
  result: "text-accent",
  evaluation: "text-muted",
  limits: "text-warn",
};

/** One row of the Evidence Ledger. Used on every project. */
export function LedgerRow({ kind, children }: { kind: Kind; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
      <dt className={`font-mono text-xs uppercase tracking-[0.12em] ${TONE[kind]}`}>
        {LABEL[kind]}
      </dt>
      <dd className="text-[0.98rem] leading-relaxed">{children}</dd>
    </div>
  );
}

/** `stacked` puts each label above its text, for narrow cards. */
export function Ledger({ children, stacked = false }: { children: ReactNode; stacked?: boolean }) {
  return (
    <dl className={`border-b border-rule ${stacked ? "[&>div]:sm:!grid-cols-1" : ""}`}>{children}</dl>
  );
}
