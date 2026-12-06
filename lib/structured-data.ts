// lib/structured-data.ts — Pure schema functions (Server-safe, no "use client")

import { SOCIAL_URLS } from "./social";
import {
  MANUFACTURING_BASE_MARKET,
  PRIORITY_TIER_MARKETS,
} from "./market-priority";

const BASE_URL = "https://fujifenix.com";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "Shanghai Fuji Fenix Elevator Co Ltd.",
    alternateName: ["FUJI FENIX", "Fuji Fenix Elevator"],
    url: BASE_URL,
    logo: `${BASE_URL}/FUJI%20FENIX%20(1).svg`,
    image: `${BASE_URL}/building-exterior.jpg`,
    description: "Total Solution for Vertical Transportation — High-performance passenger elevators, panoramic lifts, freight elevators, and escalators.",
    foundingLocation: {
      "@type": "Place",
      name: "Shanghai, China",
    },
    knowsAbout: [
      "Passenger Elevators",
      "Machine-Room-Less (MRL) Elevators",
      "High-Speed Elevators",
      "Home & Villa Elevators",
      "Hospital Bed Elevators",
      "Panoramic Observation Elevators",
      "Freight & Vehicle Elevators",
      "Commercial Escalators & Moving Walks",
      "Elevator Modernization & Preventive Maintenance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vertical Transportation Systems & Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Manufacturing & Global Supply" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Installation & Commissioning" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Modernization & Upgrades" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Preventive Elevator & Escalator Maintenance" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Repair & 24/7 Emergency Support" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Traffic Analysis & Shaft Design Consultation" } },
      ],
    },
    areaServed: [
      {
        "@type": "Country",
        name: MANUFACTURING_BASE_MARKET.name,
      },
      ...PRIORITY_TIER_MARKETS[1].map((market) => ({
        "@type": "Country",
        name: market.name,
      })),
      ...PRIORITY_TIER_MARKETS[2].map((market) => ({
        "@type": "Country",
        name: market.name,
      })),
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Building 2, No. 315 Weichang Road",
      addressLocality: "Jinshan District",
      addressRegion: "Shanghai",
      postalCode: "201500",
      addressCountry: "CN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.78,
      longitude: 121.38,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+86 157 5725 3279",
        contactType: "sales",
        areaServed: "Global",
        availableLanguage: ["en", "zh", "hi", "ar", "es", "ru"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+86 157 5725 3279",
        contactType: "customer service",
        areaServed: "Global",
        availableLanguage: ["en", "zh"],
      },
    ],
    sameAs: [...SOCIAL_URLS],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#localbusiness`,
    name: "Shanghai Fuji Fenix Elevator Co Ltd.",
    alternateName: "Fuji Fenix Elevator",
    description: "Leading manufacturer and global exporter of elevators, escalators, and moving walks in Shanghai, China.",
    telephone: "+86 157 5725 3279",
    email: "info@fujifenix.com",
    url: BASE_URL,
    logo: `${BASE_URL}/FUJI%20FENIX%20(1).svg`,
    image: `${BASE_URL}/building-exterior.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Building 2, No. 315 Weichang Road",
      addressLocality: "Jinshan District",
      addressRegion: "Shanghai",
      postalCode: "201500",
      addressCountry: "CN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.78,
      longitude: 121.38,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:30",
        closes: "18:00",
      },
    ],
    priceRange: "$$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Vertical Transportation Systems",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Passenger Elevators" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Panoramic & Observation Elevators" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Villa & Home Elevators" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hospital Bed Elevators" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Freight & Goods Elevators" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Escalators & Moving Walks" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Elevator Modernization & Preventive Maintenance" } },
      ],
    },
  };
}

export function productSchema(product: {
  title: string;
  description: string;
  image?: string;
  category?: string;
  categorySlug?: string;
  features?: string[];
  keyFeatures?: string[];
  slug: string;
  tagline?: string;
}) {
  const url = product.categorySlug
    ? `${BASE_URL}/products/${product.categorySlug}/${product.slug}`
    : `${BASE_URL}/products/${product.slug}`;

  let resolvedImage = `${BASE_URL}/hero-elevator.jpg`;
  if (product.image) {
    if (product.image.startsWith("http://") || product.image.startsWith("https://")) {
      resolvedImage = product.image;
    } else if (product.image.startsWith("/")) {
      resolvedImage = `${BASE_URL}${product.image}`;
    } else {
      resolvedImage = `${BASE_URL}/${product.image}`;
    }
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || `${product.title} by Fuji Fenix Elevator. Precision engineered elevator and escalator system.`,
    image: resolvedImage,
    url: url,
    brand: {
      "@type": "Brand",
      name: "Fuji Fenix",
      logo: `${BASE_URL}/FUJI%20FENIX%20(1).svg`,
    },
    manufacturer: {
      "@type": "Organization",
      name: "Shanghai Fuji Fenix Elevator Co Ltd.",
      url: BASE_URL,
    },
    category: product.category || "Elevators",
    additionalProperty: (product.features || []).map((f) => ({
      "@type": "PropertyValue",
      name: "Feature",
      value: f,
    })),
  };
}

export function itemListSchema(items: { name: string; url: string; description?: string; image?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url.startsWith("http") ? item.url : `${BASE_URL}${item.url.startsWith("/") ? "" : "/"}${item.url}`,
      description: item.description,
      image: item.image ? (item.image.startsWith("http") ? item.image : `${BASE_URL}${item.image.startsWith("/") ? "" : "/"}${item.image}`) : undefined,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${BASE_URL}${item.url.startsWith("/") ? "" : "/"}${item.url}`,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "Fuji Fenix Elevator",
    url: BASE_URL,
    description: "Total Solution for Vertical Transportation — Manufacturing, installation, modernization, and maintenance.",
    publisher: {
      "@type": "Organization",
      name: "Shanghai Fuji Fenix Elevator Co Ltd.",
      url: BASE_URL,
      logo: `${BASE_URL}/FUJI%20FENIX%20(1).svg`,
    },
  };
}

/**
 * Blog article schema. Used only on /blog/[slug] pages where the full article
 * is visible to users — never on category or market pages.
 */
export function blogPostingSchema(post: {
  title: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: string;
  category: string;
  keywords: string[];
  about?: string[];
}) {
  const url = `${BASE_URL}${post.path}`;
  const image = post.image.startsWith("http")
    ? post.image
    : `${BASE_URL}${post.image.startsWith("/") ? "" : "/"}${post.image}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    image,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: post.author,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Shanghai Fuji Fenix Elevator Co Ltd.",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/FUJI%20FENIX%20(1).svg`,
      },
    },
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: "en",
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    about: (post.about ?? []).map((name) => ({
      "@type": "Thing",
      name,
    })),
  };
}

/** Collection page schema for the blog index. */
export function blogCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/blog#collection`,
    url: `${BASE_URL}/blog`,
    name: "Fuji Fenix Elevator Blog",
    description:
      "Practical guides for buyers, architects and contractors specifying elevators, escalators and moving walks for international projects.",
    inLanguage: "en",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
    },
  };
}

/** Service schema for dedicated /services/[service] pages. */
export function serviceSchema(service: {
  slug: string;
  title: string;
  description: string;
  image: string;
  serviceType: string;
}) {
  const url = `${BASE_URL}/services/${service.slug}`;
  const image = service.image.startsWith("http")
    ? service.image
    : `${BASE_URL}${service.image.startsWith("/") ? "" : "/"}${service.image}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.serviceType,
    description: service.description,
    url,
    image,
    provider: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Shanghai Fuji Fenix Elevator Co Ltd.",
      url: BASE_URL,
    },
    areaServed: "Worldwide",
  };
}

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${BASE_URL}/about#aboutpage`,
    url: `${BASE_URL}/about`,
    name: "About Fuji Fenix Elevator",
    description:
      "Shanghai Fuji Fenix Elevator Co Ltd. — vertical transportation engineering, manufacturing, testing, and global export delivery.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    mainEntity: { "@id": `${BASE_URL}/#organization` },
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${BASE_URL}/contact#contactpage`,
    url: `${BASE_URL}/contact`,
    name: "Contact Fuji Fenix Elevator",
    description:
      "Request elevator and escalator quotations, hoistway layout drawings, and technical project consultation from Shanghai.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    mainEntity: { "@id": `${BASE_URL}/#organization` },
  };
}

export function solutionsPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/solutions#solutions`,
    url: `${BASE_URL}/solutions`,
    name: "Industry Elevator & Escalator Solutions | Fuji Fenix",
    description:
      "Vertical transportation solutions engineered for residential towers, commercial offices, hospitals, and transit infrastructure.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
  };
}

export function projectsCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/projects#projects`,
    url: `${BASE_URL}/projects`,
    name: "Global Elevator Installation Projects | Fuji Fenix",
    description:
      "Representative residential, commercial, panoramic, and retail elevator and escalator installations.",
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
  };
}
