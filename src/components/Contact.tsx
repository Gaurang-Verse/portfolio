import path from "node:path";
import { existsSync } from "node:fs";
import { ArrowUpRight, Download } from "lucide-react";
import { Section } from "./Section";
import { EmailMenu } from "./EmailMenu";
import { SITE } from "@/lib/site";

export function Contact() {
  const hasCv = existsSync(path.join(process.cwd(), "public", SITE.cvPath));
  const subject = "Hello Gaurang, about a role";

  return (
    <Section id="contact" eyebrow="§ 09 · Contact" title="Let's talk about a role or a problem">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="max-w-xl space-y-5 text-lg">
          <p>
            I am looking for graduate and junior roles in applied machine learning, NLP, speech and
            generative AI. I am based in Dublin and have the right to work in Ireland. I am also
            open to roles across Europe, the Middle East and India.
          </p>
          <p className="text-muted">Email is the quickest way to reach me. I reply to every message.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <EmailMenu email={SITE.email} subject={subject} />
            {hasCv ? (
              <a href={SITE.cvPath} download className="btn">
                <Download size={16} aria-hidden />
                Download CV
              </a>
            ) : null}
          </div>
        </div>

        <ul className="self-start rounded-2xl border border-rule bg-paper-2 p-2">
          <li>
            <EmailMenu email={SITE.email} subject={subject} variant="row" />
          </li>
          {[
            ["GitHub", "Gaurang-Verse", SITE.github],
            ["LinkedIn", "gaurangkumbhar", SITE.linkedin],
          ].map(([label, value, href]) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-paper"
              >
                <span>
                  <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-[0.97rem]">{value}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden
                  className="shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
