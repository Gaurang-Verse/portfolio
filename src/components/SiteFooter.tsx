import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule py-10">
      <Container className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Gaurang Kumbhar. Dublin, Ireland.</p>
        <p className="font-mono text-xs">Next.js · TypeScript · Tailwind CSS</p>
      </Container>
    </footer>
  );
}
