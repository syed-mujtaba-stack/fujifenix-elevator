import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/app/components/PageHero";
import { StructuredData } from "@/app/components/StructuredData";
import Breadcrumbs from "@/app/markets/_components/Breadcrumbs";
import CtaBand from "@/app/markets/_components/CtaBand";
import FaqList from "@/app/markets/_components/FaqList";
import SectionTitle from "@/app/markets/_components/SectionTitle";
import { PRIORITY_TIER_MARKETS, MANUFACTURING_BASE_MARKET, priorityMarketHref } from "@/lib/market-priority";
import {
  BRAND_KEYWORDS,
  BUYER_INTENT_KEYWORDS,
  MARKET_KEYWORDS,
  SERVICE_KEYWORDS,
  TECHNICAL_KEYWORDS,
  seoKeywords,
} from "@/lib/seo-keywords";
import { SERVICE_ITEMS, getServiceBySlug } from "@/lib/services-data";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/structured-data";

const SITE_URL = "https://fujifenix.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_ITEMS.map((item) => ({ service: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `${SITE_URL}/services/${service.slug}`;
  const ogImage = `${SITE_URL}${service.heroImage}`;

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    keywords: seoKeywords(
      BRAND_KEYWORDS,
      service.keywords,
      SERVICE_KEYWORDS,
      TECHNICAL_KEYWORDS,
      BUYER_INTENT_KEYWORDS,
      MARKET_KEYWORDS
    ),
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: "Fuji Fenix Elevator",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: service.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@fujifenix",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [ogImage],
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

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const url = `${SITE_URL}/services/${service.slug}`;
  const otherServices = SERVICE_ITEMS.filter((item) => item.slug !== service.slug);
  const featuredMarkets = [MANUFACTURING_BASE_MARKET, ...PRIORITY_TIER_MARKETS[1]];

  return (
    <>
      <StructuredData
        schema={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
          { name: service.shortTitle, url },
        ])}
      />
      <StructuredData
        schema={serviceSchema({
          slug: service.slug,
          title: service.title,
          description: service.metaDescription,
          image: service.heroImage,
          serviceType: service.shortTitle,
        })}
      />
      <StructuredData schema={faqSchema(service.faqs)} />

      <PageHero
        eyebrow={service.eyebrow}
        title={[service.heroTitle[0]]}
        highlight={service.heroTitle[1]}
        description={service.summary}
        image={service.heroImage}
        imageAlt={service.heroAlt}
        breadcrumb={service.shortTitle.toUpperCase()}
        breadcrumbHref="/services"
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      />

      {/* Overview & Deliverables */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-gutter mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionTitle
              eyebrow="Service overview"
              title={service.title}
              description={service.summary}
            />
            <div className="space-y-5">
              {service.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-[15px] leading-relaxed text-slate-600 md:text-[15.5px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {service.supportedSystems.map((sys) => (
                <Link
                  key={sys.href}
                  href={sys.href}
                  className="border border-slate-200 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-700 transition-colors hover:border-[#0047BB] hover:text-[#0047BB]"
                >
                  {sys.label} &rarr;
                </Link>
              ))}
            </div>
          </div>

          <aside className="h-fit border border-slate-200 bg-slate-50 p-6 md:p-8">
            <span className="eyebrow text-[#0047BB]">Technical scope</span>
            <dl className="mt-6 divide-y divide-slate-200">
              {service.deliverables.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="text-[12.5px] leading-relaxed text-[#0f172a] sm:text-right">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/cta"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#0047BB] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047BB] transition-opacity hover:opacity-70"
            >
              Request service proposal
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </aside>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="container-gutter mx-auto max-w-[1440px]">
          <SectionTitle
            eyebrow="What is included"
            title={`Core deliverables for ${service.shortTitle.toLowerCase()}`}
            description="Every stage is documented for developers, MEP consultants, building owners and local installation partners."
          />
          <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {service.scopeItems.map((item, idx) => (
              <div key={item.title} className="bg-white p-6 md:p-8">
                <span className="heading text-[32px] leading-none text-slate-200">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="subheading mt-5 text-[15px] text-[#0f172a]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-gutter mx-auto max-w-[1440px]">
          <SectionTitle
            eyebrow="Execution workflow"
            title="Four-step engineering delivery"
            description="Clear technical milestones from project brief to handover and ongoing support."
          />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <li
                key={step.step}
                className="border border-slate-200 bg-white p-6"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center bg-[#071324] eyebrow text-white">
                  {step.step}
                </div>
                <h3 className="subheading text-[14px] text-[#0f172a]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Global Coverage */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 md:py-16">
        <div className="container-gutter mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="eyebrow text-[#0047BB]">Global service reach</span>
              <h2 className="heading mt-2 text-[22px] text-[#0f172a]">
                Supported across China &amp; international export markets
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {featuredMarkets.map((market) => (
                <Link
                  key={market.slug}
                  href={priorityMarketHref(market.code)}
                  className="border border-slate-200 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-700 transition-colors hover:border-[#0047BB] hover:text-[#0047BB]"
                >
                  {market.shortName}
                </Link>
              ))}
              <Link
                href="/markets"
                className="border border-[#0047BB] bg-[#0047BB] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#071324]"
              >
                All 22 Markets &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-24">
        <div className="container-gutter mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionTitle
              eyebrow="Service FAQ"
              title={`Common questions about ${service.shortTitle.toLowerCase()}`}
              description="Practical answers for developers, contractors and facility teams."
            />
            <FaqList faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="container-gutter mx-auto max-w-[1440px]">
          <SectionTitle
            eyebrow="All services"
            title="Explore complete lifecycle services"
            description="Combine manufacturing, installation, modernization and maintenance with one Shanghai engineering partner."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex flex-col justify-between border border-slate-200 bg-white p-6 transition-colors hover:border-[#0047BB]"
              >
                <div>
                  <span className="eyebrow text-[#0047BB]">{other.eyebrow}</span>
                  <h3 className="subheading mt-3 text-[16px] text-[#0f172a] transition-colors group-hover:text-[#0047BB]">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-500">
                    {other.summary}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0047BB]">
                  Learn more <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Need ${service.shortTitle.toLowerCase()} for your project?`}
        description="Send your building parameters, city and timeline. Our engineering team will respond with specifications, drawings and a commercial proposal."
        primaryHref="/contact"
        primaryLabel="Contact engineering"
        secondaryHref="/services"
        secondaryLabel="All services"
      />
    </>
  );
}
