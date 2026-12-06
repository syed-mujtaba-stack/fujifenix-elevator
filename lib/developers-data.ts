/**
 * Developer team profiles & SEO metadata for /developers and /developers/[slug].
 *
 * Content, roles, short bios and social/portfolio links are sourced directly
 * from each developer's live portfolio so the site stays concise and routes
 * visitor traffic to their personal portfolios.
 */

export type SocialKey =
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "pypi"
  | "resume"
  | "email";

export interface DeveloperSocial {
  key: SocialKey;
  label: string;
  href: string;
}

export interface Developer {
  slug: string;
  name: string;
  firstName: string;
  lastName: string;
  image: string;
  imagePosition: string;
  role: string;
  location: string;
  city: string;
  countryCode: string;
  shortBio: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  knowsAbout: string[];
  portfolio: string;
  portfolioLabel: string;
  socials: DeveloperSocial[];
}

export const DEVELOPERS: readonly Developer[] = [
  {
    slug: "yusra-ateeq",
    name: "Yusra Ateeq",
    firstName: "Yusra",
    lastName: "Ateeq",
    image: "/developers/yusra-ateeq.jpg",
    imagePosition: "object-top",
    role: "Agentic AI Engineer & Full-Stack Developer",
    location: "Nazimabad, Karachi, Pakistan",
    city: "Karachi",
    countryCode: "PK",
    shortBio:
      "Agentic AI Engineer & Full-Stack Developer in Karachi with 2+ years of experience building intelligent software powered by AI, cloud & DevOps, and modern UI — 20+ projects delivered for 15+ clients. Explore her full work, resume, and case studies on her portfolio.",
    seoTitle:
      "Yusra Ateeq | Agentic AI Engineer & Full-Stack Developer — Portfolio & Links",
    seoDescription:
      "Yusra Ateeq is an Agentic AI Engineer & Full-Stack Developer in Karachi, Pakistan (20+ projects, 15+ clients). Co-developer of Fuji Fenix Elevator. Visit her portfolio, GitHub, LinkedIn, and Instagram.",
    keywords: [
      "Yusra Ateeq",
      "Yusra Ateeq developer",
      "Yusra Ateeq portfolio",
      "Yusra Ateeq Karachi",
      "Yusra Ateeq full stack developer",
      "Yusra Ateeq agentic AI engineer",
      "Yusra Ateeq WordPress developer",
      "Yusra Ateeq Next.js developer",
      "full stack developer Karachi",
      "agentic AI engineer Pakistan",
      "Fuji Fenix developer Yusra Ateeq",
    ],
    knowsAbout: [
      "Agentic AI",
      "Full-Stack Web Development",
      "React",
      "Next.js",
      "TypeScript",
      "LangChain",
      "RAG",
      "Cloud & DevOps",
      "UI/UX Design",
      "WordPress",
    ],
    portfolio: "https://yusraateeq-portfolio.vercel.app/",
    portfolioLabel: "Visit Yusra's Portfolio",
    socials: [
      { key: "github", label: "GitHub", href: "https://github.com/yusraateeq" },
      {
        key: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/yusra-ateeq-00797a2b1",
      },
      {
        key: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/ateeq.yusra",
      },
      {
        key: "resume",
        label: "Resume",
        href: "https://yusraateeq-portfolio.vercel.app/resume.pdf",
      },
      {
        key: "email",
        label: "Email",
        href: "mailto:yusraateeq112@gmail.com",
      },
    ],
  },
  {
    slug: "syed-mujtaba-abbas",
    name: "Syed Mujtaba Abbas",
    firstName: "Syed Mujtaba",
    lastName: "Abbas",
    image: "/developers/syed-mujtaba-abbas.jpg",
    imagePosition: "object-top",
    role: "Full-Stack Developer & Agentic AI Engineer",
    location: "Karachi, Pakistan",
    city: "Karachi",
    countryCode: "PK",
    shortBio:
      "Full-Stack Developer & Agentic AI Engineer in Karachi building Next.js storefronts with Sanity CMS, WhatsApp AI chatbots, and Python APIs with FastAPI and Django — with 25+ shipped systems including Fuji Fenix Elevator and SetupCI. Visit his portfolio for full projects and services.",
    seoTitle:
      "Syed Mujtaba Abbas | Full-Stack Developer & Agentic AI Engineer — Portfolio & Links",
    seoDescription:
      "Syed Mujtaba Abbas is a Full-Stack Developer & Agentic AI Engineer in Karachi, Pakistan (Next.js 16, Sanity CMS, FastAPI, Django, WhatsApp AI, SetupCI). Co-developer of Fuji Fenix Elevator.",
    keywords: [
      "Syed Mujtaba Abbas",
      "Syed Mujtaba Abbas developer",
      "Syed Mujtaba Abbas portfolio",
      "Syed Mujtaba Abbas Karachi",
      "Syed Mujtaba Abbas full stack developer",
      "Syed Mujtaba Abbas agentic AI engineer",
      "Next.js 16 developer Pakistan",
      "Sanity CMS developer Karachi",
      "WhatsApp AI chatbot developer",
      "SetupCI PyPI",
      "Fuji Fenix developer Syed Mujtaba Abbas",
    ],
    knowsAbout: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Sanity Headless CMS",
      "Agentic AI",
      "OpenAI Agents SDK",
      "Google Gemini API",
      "WhatsApp Cloud API",
      "Playwright Automation",
      "FastAPI",
      "Django REST Framework",
      "Technical SEO",
    ],
    portfolio: "https://www.syedmujtabaabbas.xyz/",
    portfolioLabel: "Visit Mujtaba's Portfolio",
    socials: [
      {
        key: "github",
        label: "GitHub",
        href: "https://github.com/syed-mujtaba-stack",
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/creative-mujtaba",
      },
      {
        key: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/syed_mujtaba_abbas_",
      },
      {
        key: "x",
        label: "X (Twitter)",
        href: "https://x.com/mujtaba_ai",
      },
      {
        key: "pypi",
        label: "PyPI (SetupCI)",
        href: "https://pypi.org/project/setupci/",
      },
      {
        key: "email",
        label: "Email",
        href: "mailto:abbasmujtaba125@gmail.com",
      },
    ],
  },
] as const;

export function getDeveloperBySlug(slug: string): Developer | undefined {
  return DEVELOPERS.find((dev) => dev.slug === slug);
}

export function developerPath(slug: string): string {
  return `/developers/${slug}`;
}
