import type { ResultsTable as Table } from "@/data/projects";

export function ResultsTable({ table }: { table: Table }) {
  // Each scrollable region needs a label of its own, since a page can carry
  // several tables.
  const label = `${table.caption.split(".")[0]}, scrollable table`;
  return (
    <figure>
      <figcaption className="mb-3 text-sm text-muted">{table.caption}</figcaption>
      <div className="overflow-x-auto rounded-xl border border-rule" tabIndex={0} role="region" aria-label={label}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-rule font-mono text-xs uppercase tracking-[0.1em] text-muted">
            {table.columns.map((c, i) => (
              <th key={c} scope="col" className={`px-4 py-3 font-normal ${i > 1 && !table.textual ? "text-right" : ""}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr
              key={r}
              className={`border-b border-rule last:border-b-0 ${r === table.highlight ? "bg-accent/10 font-medium" : ""}`}
            >
              {row.map((cell, i) => (
                <td key={i} className={`px-4 py-3 ${i > 1 && !table.textual ? "text-right font-mono" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  );
}
