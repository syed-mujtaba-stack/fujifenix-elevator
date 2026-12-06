import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Package,
  Twitter,
} from "lucide-react";
import PageHero from "@/app/components/PageHero";
import { StructuredData } from "@/app/components/StructuredData";
import Breadcrumbs from "@/app/markets/_components/Breadcrumbs";
import {
  DEVELOPERS,
  developerPath,
  type SocialKey,
} from "@/lib/developers-data";
import { breadcrumbSchema } from "@/lib/structured-data";

const SITE_URL = "https://fujifenix.com";

export const metadata: Metadata = {
  title: {
    absolute:
      "Fuji Fenix Developers | Yusra Ateeq & Syed Mujtaba Abbas — Full-Stack & Agentic AI",
  },
  description:
    "Meet the Fuji Fenix Elevator website developers: Yusra Ateeq and Syed Mujtaba Abbas — Full-Stack Developers and Agentic AI Engineers in Karachi, Pakistan. Visit their profiles, portfolios, GitHub, LinkedIn, and social links.",
  keywords: [
    "Fuji Fenix developers",
    "Fuji Fenix website development team",
    "Yusra Ateeq",
    "Yusra Ateeq portfolio",
    "Yusra Ateeq developer",
    "Syed Mujtaba Abbas",
    "Syed Mujtaba Abbas portfolio",
    "Syed Mujtaba Abbas developer",
    "full stack developer Karachi",
    "agentic AI engineer Pakistan",
    "Next.js developer Karachi",
    "Sanity CMS developer Pakistan",
  ],
  authors: DEVELOPERS.map((dev) => ({
    name: dev.name,
    url: dev.portfolio,
  })),
  creator: "Yusra Ateeq and Syed Mujtaba Abbas",
  category: "Web Development",
  alternates: {
    canonical: `${SITE_URL}/developers`,
    languages: {
      en: `${SITE_URL}/developers`,
      "x-default": `${SITE_URL}/developers`,
    },
  },
  openGraph: {
    title: "Fuji Fenix Developers | Yusra Ateeq & Syed Mujtaba Abbas",
    description:
      "Full-Stack Developers and Agentic AI Engineers behind Fuji Fenix Elevator. Explore their short bios, portfolios, and social links.",
    url: `${SITE_URL}/developers`,
    siteName: "Fuji Fenix Elevator",
    locale: "en_US",
    type: "profile",
    images: [`${SITE_URL}/hero-elevator.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    site: "@fujifenix",
    title: "Fuji Fenix Developers | Yusra Ateeq & Syed Mujtaba Abbas",
    description:
      "Full-Stack Developers and Agentic AI Engineers behind Fuji Fenix Elevator. Visit their portfolios and social profiles.",
    images: [`${SITE_URL}/hero-elevator.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const SOCIAL_ICONS: Record<SocialKey, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  x: Twitter,
  pypi: Package,
  resume: FileText,
  email: Mail,
};

export default function DevelopersPage() {
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/developers#page`,
    url: `${SITE_URL}/developers`,
    name: "Fuji Fenix Developers | Yusra Ateeq & Syed Mujtaba Abbas",
    description:
      "Short profiles, portfolios, and social links for the developers who built the Fuji Fenix Elevator platform.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
    mainEntity: DEVELOPERS.map((developer) => ({
      "@type": "Person",
      "@id": `${SITE_URL}${developerPath(developer.slug)}#person`,
      name: developer.name,
      jobTitle: developer.role,
      description: developer.shortBio,
      image: `${SITE_URL}${developer.image}`,
      url: `${SITE_URL}${developerPath(developer.slug)}`,
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: developer.city,
          addressCountry: developer.countryCode,
        },
      },
      knowsAbout: developer.knowsAbout,
      sameAs: [
        developer.portfolio,
        ...developer.socials
          .map((social) => social.href)
          .filter((href) => href.startsWith("http")),
      ],
    })),
  };

  return (
    <>
      <StructuredData schema={profilePageSchema} />
      <StructuredData
        schema={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Developers", url: `${SITE_URL}/developers` },
        ])}
      />

      <PageHero
        eyebrow="DEVELOPMENT TEAM"
        title={["THE DEVELOPERS"]}
        description="Meet Yusra Ateeq and Syed Mujtaba Abbas — the Full-Stack & Agentic AI Engineers behind the Fuji Fenix platform."
        image="/hero-elevator.jpg"
        imageAlt="Fuji Fenix Elevator engineering team"
        breadcrumb="DEVELOPERS"
        titleBlue
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Developers" }]}
      />

      {/* Team profiles */}
      <section className="bg-white section-gap">
        <div className="container-gutter">
          <div className="mb-10 flex items-center gap-3 md:mb-12">
            <div className="h-px w-8 bg-[#0047BB]" />
            <span className="eyebrow text-[#0047BB]">
              WHO BUILT THIS PLATFORM
            </span>
          </div>

          <div className="mb-12 max-w-3xl">
            <h2
              className="heading text-[#0f172a]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              Engineering &amp; AI build team
            </h2>
            <p className="body-text mt-4 text-slate-500">
              Designed and engineered by independent Full-Stack Developers and
              Agentic AI Engineers. View each developer&apos;s profile or jump
              directly to their personal portfolio for full projects, case
              studies, and services.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {DEVELOPERS.map((developer) => (
              <article
                key={developer.slug}
                className="group flex h-full flex-col overflow-hidden border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0047BB] hover:shadow-[0_18px_44px_-28px_rgba(0,71,187,0.45)]"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-slate-100">
                  <Link
                    href={developerPath(developer.slug)}
                    className="block h-full w-full"
                    aria-label={`Open ${developer.name}'s profile page`}
                  >
                    <Image
                      src={developer.image}
                      alt={`${developer.name} — ${developer.role}`}
                      fill
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      priority={false}
                      className={`object-cover ${developer.imagePosition} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </Link>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071324]/80 via-[#071324]/15 to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h3 className="heading text-[clamp(24px,2.5vw,32px)] text-white">
                        <Link
                          href={developerPath(developer.slug)}
                          className="hover:underline"
                        >
                          {developer.name}
                        </Link>
                      </h3>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-200">
                        <MapPin
                          className="h-3.5 w-3.5 text-[#60a5fa]"
                          aria-hidden="true"
                        />
                        <span>{developer.location}</span>
                      </div>
                    </div>

                    <a
                      href={developer.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-shrink-0 items-center gap-2 bg-[#0047BB] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-white hover:text-[#0047BB]"
                    >
                      {developer.portfolioLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <div className="text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-[#0047BB]">
                    {developer.role}
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    {developer.shortBio}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {developer.socials.map((social) => {
                      const Icon = SOCIAL_ICONS[social.key];
                      const isExternal = social.href.startsWith("http");
                      return (
                        <a
                          key={social.href}
                          href={social.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          aria-label={`${developer.name} — ${social.label}`}
                          className="inline-flex items-center gap-2 border border-slate-200 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600 transition-colors duration-200 hover:border-[#0047BB] hover:bg-[#0047BB] hover:text-white"
                        >
                          <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                          {social.label}
                        </a>
                      );
                    })}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 mt-7">
                    <Link
                      href={developerPath(developer.slug)}
                      className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f172a] transition-colors hover:text-[#0047BB]"
                    >
                      View Developer Page
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={developer.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-b border-[#0047BB] pb-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047BB] transition-opacity hover:opacity-75"
                    >
                      Open Portfolio
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
