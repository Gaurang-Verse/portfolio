// On Vercel the production domain is provided automatically. Set NEXT_PUBLIC_SITE_URL to use a custom domain.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const SITE = {
  url: siteUrl,
  name: "Gaurang Kumbhar",
  role: "AI Engineer · Machine Learning Engineer · NLP & Applied AI",
  location: "Dublin, Ireland",
  email: "gaurang.kumbhar1332003@gmail.com",
  github: "https://github.com/Gaurang-Verse",
  linkedin: "https://www.linkedin.com/in/gaurangkumbhar/",
  cvPath: "/Gaurang-Kumbhar-CV.pdf",
} as const;

export const SEO = {
  title: "Gaurang Kumbhar | AI Engineer, Machine Learning Engineer",
  description:
    "Gaurang Kumbhar is an AI and machine learning engineer in Dublin (MSc Computing, AI, Dublin City University) working on NLP, speech recognition and applied AI. Case studies with results, evaluation methods and known limits.",
} as const;
