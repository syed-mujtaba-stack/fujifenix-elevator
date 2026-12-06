import { NextResponse } from "next/server";
import { safeFetch } from "@/sanity/lib/client";
import {
  allProductsQuery,
  categoriesQuery,
  type SanityCategoryItem,
  type SanityProductItem,
} from "@/sanity/lib/queries";
import { COMPANY, CONTACT } from "@/app/data/content";
import { SERVICE_ITEMS } from "@/lib/services-data";
import { MARKETS, marketPath } from "@/lib/markets";
import { BLOG_POSTS, blogPath } from "@/lib/blog-data";
import { DEVELOPERS, developerPath } from "@/lib/developers-data";

export const revalidate = 3600;

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fujifenix.com"
).replace(/\/+$/, "");

/**
 * Dynamic machine-readable Markdown catalog for Generative Engine Optimization (GEO).
 * Gives AI search engines and assistants verified, structured facts about
 * Fuji Fenix products, services, markets, guides and contact endpoints.
 */
export async function GET() {
  const [categories, products] = await Promise.all([
    safeFetch<SanityCategoryItem[]>(categoriesQuery, {}, []),
    safeFetch<SanityProductItem[]>(allProductsQuery, {}, []),
  ]);

  const lines: string[] = [
    `# ${COMPANY.name} (${COMPANY.displayName}) — Complete Reference`,
    "",
    `> ${COMPANY.tagline}`,
    "",
    COMPANY.about1,
    "",
    COMPANY.about2,
    "",
    "## Official Contact & Manufacturing Base",
    `- Legal Entity: ${COMPANY.name}`,
    `- Website: ${BASE_URL}`,
    `- Address: ${CONTACT.address}`,
    `- Phone: ${CONTACT.phone}`,
    `- Email: ${CONTACT.email}`,
    "",
    "## Product Categories",
    ...categories.map(
      (cat) =>
        `- **${cat.title}** (${BASE_URL}/products/${cat.slug}) — ${cat.productCount} systems${cat.description ? `: ${cat.description}` : ""}`
    ),
    "",
    "## Product Catalog",
    ...products.map((p) => {
      const url = `${BASE_URL}/products/${p.categorySlug}/${p.slug}`;
      return `- **${p.title}** [${p.category}] (${url})${p.description ? `: ${p.description}` : ""}`;
    }),
    "",
    "## Lifecycle Services",
    ...SERVICE_ITEMS.map(
      (s) =>
        `### ${s.title} (${BASE_URL}/services/${s.slug})\n${s.summary}\n${s.overview.join("\n\n")}\n`
    ),
    "## Global Markets & Export Coverage",
    ...MARKETS.map(
      (m) =>
        `- **${m.country} (${m.code})** (${BASE_URL}${marketPath(m.slug)}) — Region: ${m.region}; Ports: ${m.logistics.ports}; Focuses: ${m.focuses.join(", ")}.`
    ),
    "",
    "## Buying & Technical Guides",
    ...BLOG_POSTS.map(
      (post) =>
        `- **${post.title}** (${BASE_URL}${blogPath(post.slug)}): ${post.description}`
    ),
    "",
    "## Website Development Team",
    ...DEVELOPERS.map(
      (dev) =>
        `- **${dev.name}** (${BASE_URL}${developerPath(dev.slug)}) — ${dev.role} (${dev.location})`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
