import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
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
  getDeveloperBySlug,
  type SocialKey,
} from "@/lib/developers-data";
import { breadcrumbSchema } from "@/lib/structured-data";

const SITE_URL = "https://fujifenix.com";

const SOCIAL_ICONS: Record<SocialKey, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  x: Twitter,
  pypi: Package,
  resume: FileText,
  email: Mail,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return DEVELOPERS.map((developer) => ({ slug: developer.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const developer = getDeveloperBySlug(slug);
  if (!developer) return {};

  const url = `${SITE_URL}${developerPath(developer.slug)}`;
  const imageUrl = `${SITE_URL}${developer.image}`;

  return {
    title: { absolute: developer.seoTitle },
    description: developer.seoDescription,
    keywords: developer.keywords,
    authors: [{ name: developer.name, url: developer.portfolio }],
    creator: developer.name,
    category: "Software Engineering & AI",
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "profile",
      locale: "en_US",
      url,
      siteName: "Fuji Fenix Elevator",
      title: developer.seoTitle,
      description: developer.seoDescription,
      firstName: developer.firstName,
      lastName: developer.lastName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 960,
          alt: `${developer.name} — ${developer.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@fujifenix",
      title: developer.seoTitle,
      description: developer.seoDescription,
      images: [imageUrl],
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
}

export default async function DeveloperProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const developer = getDeveloperBySlug(slug);
  if (!developer) notFound();

  const url = `${SITE_URL}${developerPath(developer.slug)}`;
  const teammates = DEVELOPERS.filter((item) => item.slug !== developer.slug);

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profilepage`,
    url,
    name: developer.seoTitle,
    description: developer.seoDescription,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: developer.name,
      givenName: developer.firstName,
      familyName: developer.lastName,
      jobTitle: developer.role,
      description: developer.shortBio,
      image: `${SITE_URL}${developer.image}`,
      url,
      mainEntityOfPage: url,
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
    },
  };

  return (
    <>
      <StructuredData schema={profileSchema} />
      <StructuredData
        schema={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Developers", url: `${SITE_URL}/developers` },
          { name: developer.name, url },
        ])}
      />

      <PageHero
        eyebrow="FUJI FENIX DEVELOPER"
        title={[developer.name.toUpperCase()]}
        description={developer.role}
        image="/hero-elevator.jpg"
        imageAlt={`${developer.name} — ${developer.role}`}
        breadcrumb={developer.name.toUpperCase()}
        breadcrumbHref="/developers"
        titleBlue
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Developers", href: "/developers" },
          { label: developer.name },
        ]}
      />

      {/* Focused Profile Card -> Portfolio & Social Redirect */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-gutter mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="relative aspect-[4/4.4] w-full overflow-hidden border border-slate-200 bg-slate-100">
            <Image
              src={developer.image}
              alt={`${developer.name} — ${developer.role}`}
              fill
              priority
              sizes="(min-width: 1024px) 38vw, 100vw"
              className={`object-cover ${developer.imagePosition}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071324]/75 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 text-[11px] font-medium text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                <span>{developer.location}</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#0047BB]" aria-hidden="true" />
              <span className="eyebrow text-[#0047BB]">DEVELOPER PROFILE</span>
            </div>

            <h2
              className="heading text-[#0f172a]"
              style={{ fontSize: "var(--fs-h2)" }}
            >
              {developer.name}
            </h2>

            <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#0047BB]">
              {developer.role}
            </p>

            <p className="mt-6 text-[16px] leading-[1.8] text-slate-600">
              {developer.shortBio}
            </p>

            {/* Primary Portfolio Redirect CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={developer.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#0047BB] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-[#071324]"
              >
                {developer.portfolioLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/developers"
                className="inline-flex items-center gap-2 border border-slate-300 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0f172a] transition-colors hover:border-[#0047BB] hover:text-[#0047BB]"
              >
                All Developers
              </Link>
            </div>

            {/* Verified Social Links */}
            <div className="mt-9 border-t border-slate-200 pt-7">
              <div className="eyebrow mb-4 text-slate-400">
                PORTFOLIO &amp; SOCIAL LINKS
              </div>
              <div className="flex flex-wrap gap-2.5">
                {developer.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.key];
                  const isExternal = social.href.startsWith("http");
                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={`${developer.name} on ${social.label}`}
                      className="inline-flex items-center gap-2 border border-slate-200 bg-slate-50 px-4 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-700 transition-colors duration-200 hover:border-[#0047BB] hover:bg-[#0047BB] hover:text-white"
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Co-developer */}
      {teammates.length > 0 ? (
        <section className="border-t border-slate-200 bg-slate-50 py-14">
          <div className="container-gutter mx-auto max-w-[1280px]">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="eyebrow text-[#0047BB]">CO-DEVELOPER</span>
              <Link
                href="/developers"
                className="border-b border-[#0047BB] pb-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0047BB]"
              >
                View Team &rarr;
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {teammates.map((mate) => (
                <Link
                  key={mate.slug}
                  href={developerPath(mate.slug)}
                  className="group flex items-center gap-5 border border-slate-200 bg-white p-5 transition-colors hover:border-[#0047BB]"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-slate-100">
                    <Image
                      src={mate.image}
                      alt={mate.name}
                      fill
                      sizes="80px"
                      className={`object-cover ${mate.imagePosition}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="heading text-[18px] text-[#0f172a] transition-colors group-hover:text-[#0047BB]">
                      {mate.name}
                    </div>
                    <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0047BB]">
                      {mate.role}
                    </div>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      View profile &amp; portfolio &rarr;
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
