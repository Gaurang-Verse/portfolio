import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { EarlierWork } from "@/components/EarlierWork";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Method } from "@/components/Method";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Research } from "@/components/Research";
import { Contact } from "@/components/Contact";
import { SEO, SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "AI Engineer",
  description: SEO.description,
  url: SITE.url,
  address: { "@type": "PostalAddress", addressLocality: "Dublin", addressCountry: "IE" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Dublin City University" },
    { "@type": "CollegeOrUniversity", name: "Savitribai Phule Pune University" },
  ],
  knowsAbout: ["Machine learning", "Natural language processing", "Speech recognition", "Time-series forecasting", "MLOps"],
  sameAs: [SITE.github, SITE.linkedin],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Work />
      <EarlierWork />
      <About />
      <Expertise />
      <Method />
      <Experience />
      <Education />
      <Research />
      <Contact />
    </main>
  );
}
