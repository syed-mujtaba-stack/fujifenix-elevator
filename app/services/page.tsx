import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import { StructuredData } from "@/app/components/StructuredData";
import ServicesContent from "./ServicesContent";
import {
  BRAND_KEYWORDS,
  SERVICE_KEYWORDS,
  TECHNICAL_KEYWORDS,
  BUYER_INTENT_KEYWORDS,
  MARKET_KEYWORDS,
  seoKeywords,
} from "@/lib/seo-keywords";
import { SERVICE_ITEMS } from "@/lib/services-data";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";

const SITE_URL = "https://fujifenix.com";

export const metadata: Metadata = {
  title: "Elevator Installation, Modernization & Maintenance Services | Fuji Fenix",
  description:
    "Comprehensive lifecycle elevator and escalator services: precision manufacturing, turnkey installation, complete system modernization, 24/7 maintenance, and emergency response.",
  keywords: seoKeywords(
    BRAND_KEYWORDS,
    SERVICE_KEYWORDS,
    TECHNICAL_KEYWORDS,
    BUYER_INTENT_KEYWORDS,
    MARKET_KEYWORDS,
    ["elevator services", "escalator services", "24/7 elevator support"]
  ),
  alternates: {
    canonical: `${SITE_URL}/services`,
    languages: {
      en: `${SITE_URL}/services`,
      "x-default": `${SITE_URL}/services`,
    },
  },
  openGraph: {
    title: "Elevator Services & Modernization | Fuji Fenix",
    description:
      "End-to-end vertical transportation services: engineering, installation, modernization, and preventative maintenance.",
    url: `${SITE_URL}/services`,
    siteName: "Fuji Fenix Elevator",
    images: [`${SITE_URL}/building-exterior.jpg`],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@fujifenix",
    title: "Elevator Services & Modernization | Fuji Fenix",
    description:
      "End-to-end vertical transportation services: engineering, installation, modernization, and preventative maintenance.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        schema={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
        ])}
      />
      <StructuredData
        schema={itemListSchema(
          SERVICE_ITEMS.map((item) => ({
            name: item.title,
            url: `/services/${item.slug}`,
            description: item.summary,
            image: item.heroImage,
          }))
        )}
      />
      <PageHero
        eyebrow="OUR SERVICES"
        title={["TOTAL CARE,"]}
        highlight="EVERY FLOOR"
        description="Manufacturing, installation, modernization, maintenance, and rapid emergency response — one partner for the entire lifecycle of your vertical transportation."
        image="/building-exterior.jpg"
        breadcrumb="SERVICES"
      />
      <ServicesContent />
    </>
  );
}
