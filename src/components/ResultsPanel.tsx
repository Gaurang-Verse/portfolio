import { Reveal } from "./Reveal";

type Row = { label: string; value: number; highlight?: boolean };

function Chart({
  title,
  unit,
  rows,
  max,
  note,
}: {
  title: string;
  unit: string;
  rows: Row[];
  max: number;
  note: string;
}) {
  return (
    <figure>
      <figcaption className="text-sm">
        <span className="font-medium">{title}</span>
        <span className="block font-mono text-xs text-muted">{unit}</span>
      </figcaption>
      <ul className="mt-3 space-y-2.5">
        {rows.map((r, i) => (
          <li key={r.label} className="grid grid-cols-[7.6rem_1fr_3rem] items-center gap-3 text-sm">
            <span className="truncate text-muted">{r.label}</span>
            <span className="h-2.5 rounded-full bg-rule">
              <span
                className={`bar block h-full rounded-full ${r.highlight ? "bg-gradient-to-r from-sig-2 to-sig-3" : "bg-ink/25"}`}
                style={{ width: `${(r.value / max) * 100}%`, "--i": i } as React.CSSProperties}
              />
            </span>
            <span className={`text-right font-mono text-xs ${r.highlight ? "text-accent" : ""}`}>
              {r.value.toFixed(3)}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p>
    </figure>
  );
}

/** Hero panel: two real results from the public repositories, drawn as bars. */
export function ResultsPanel() {
  return (
    <Reveal className="spot glass rounded-2xl p-6 sm:p-7">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        Measured, not estimated
      </p>

      <div className="mt-6 space-y-8">
        <Chart
          title="Household electricity, next 24 hours"
          unit="Backtest RMSE in kW, lower is better"
          max={0.9}
          rows={[
            { label: "Seasonal naive", value: 0.819 },
            { label: "Linear regression", value: 0.638 },
            { label: "LightGBM", value: 0.616, highlight: true },
          ]}
          note="12 walk-forward folds. The 90-day holdout, scored once, gave 0.655 kW."
        />
        <div className="border-t border-rule" />
        <Chart
          title="arXiv category classifier, 172 labels"
          unit="Validation micro-F1, higher is better"
          max={0.7}
          rows={[
            { label: "TF-IDF + LogReg", value: 0.471 },
            { label: "DistilBERT", value: 0.593, highlight: true },
          ]}
          note="Threshold chosen on validation. The test set, scored once, gave 0.596."
        />
      </div>
    </Reveal>
  );
}
