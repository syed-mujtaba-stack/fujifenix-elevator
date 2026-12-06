import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import { StructuredData } from "@/app/components/StructuredData";
import ContactContent from "./ContactContent";
import {
  BRAND_KEYWORDS,
  SERVICE_KEYWORDS,
  BUYER_INTENT_KEYWORDS,
  MARKET_KEYWORDS,
  seoKeywords,
} from "@/lib/seo-keywords";
import { breadcrumbSchema, contactPageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Fuji Fenix Elevator | Request a Quote & Engineering Consultation",
  description:
    "Get in touch with Fuji Fenix Elevator in Shanghai, China. Request price quotes, technical specifications, hoistway layout drawings, or after-sales elevator support.",
  keywords: seoKeywords(
    BRAND_KEYWORDS,
    SERVICE_KEYWORDS,
    BUYER_INTENT_KEYWORDS,
    MARKET_KEYWORDS,
    [
      "contact Fuji Fenix",
      "elevator price quote",
      "elevator manufacturer contact",
      "Shanghai elevator factory contact",
      "elevator supplier inquiries",
      "request elevator quotation",
      "elevator technical consultation",
      "escalator quote request",
    ]
  ),
  alternates: {
    canonical: "https://fujifenix.com/contact",
  },
  openGraph: {
    title: "Contact Fuji Fenix Elevator | Global Sales & Support",
    description:
      "Connect with our elevator engineering specialists for customized quotations and technical project planning.",
    url: "https://fujifenix.com/contact",
    images: ["https://fujifenix.com/about-lobby.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Fuji Fenix Elevator | Global Sales & Support",
    description:
      "Connect with our elevator engineering specialists for customized quotations and technical project planning.",
  },
};

export default function ContactPage() {
  return (
    <>
      <StructuredData schema={contactPageSchema()} />
      <StructuredData
        schema={breadcrumbSchema([
          { name: "Home", url: "https://fujifenix.com" },
          { name: "Contact", url: "https://fujifenix.com/contact" },
        ])}
      />
      <PageHero
        eyebrow="CONTACT US"
        title={["GET IN", "TOUCH"]}
        titleBlue
        description="Tell us about your project — our team will help you find the right solution."
        image="/about-lobby.jpg"
        breadcrumb="CONTACT"
      />
      <ContactContent />
    </>
  );
}
