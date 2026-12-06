import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

/** A numbered-notebook style section: mono eyebrow, serif heading, rule above. */
export function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-3 max-w-2xl font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
        </Reveal>
        {children ? (
          <Reveal className="mt-8" delay={120}>
            {children}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
