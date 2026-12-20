import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import PageTransition from "./components/PageTransition";
import PageLoader from "./components/PageLoader";
import AnimatedWhiteBackground from "./components/AnimatedWhiteBackground";
import { StructuredData } from "./components/StructuredData";
import CountrySuggestion from "./components/CountrySuggestion";
import MetaPixel from "./components/MetaPixel";
import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from "@/lib/structured-data";
import {
  BRAND_KEYWORDS,
  PRODUCT_KEYWORDS,
  TECHNICAL_KEYWORDS,
  BUYER_INTENT_KEYWORDS,
  MARKET_KEYWORDS,
  GLOBAL_MARKET_KEYWORDS,
  seoKeywords,
} from "@/lib/seo-keywords";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fujifenix.com"),
  title: {
    default: "Fuji Fenix Elevator | Elevator & Escalator Solutions",
    template: "%s | Fuji Fenix Elevator",
  },
  description:
    "Fuji Fenix Elevator is a leading provider of elevator and escalator solutions, combining advanced technology with precision engineering for residential, commercial, healthcare, and infrastructure projects.",
  keywords: seoKeywords(
    BRAND_KEYWORDS,
    PRODUCT_KEYWORDS,
    TECHNICAL_KEYWORDS,
    BUYER_INTENT_KEYWORDS,
    GLOBAL_MARKET_KEYWORDS,
    MARKET_KEYWORDS
  ),
  verification: {
    google: "QCYK7KIg9f2yKjSAsu63MtlI0zIRtadlunap1k7rzJY",
    other: {
      ...(process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION
        ? { "baidu-site-verification": process.env.NEXT_PUBLIC_BAIDU_SITE_VERIFICATION }
        : {}),
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fujifenix.com",
    siteName: "Fuji Fenix Elevator",
    title: "Fuji Fenix Elevator | Elevator & Escalator Solutions",
    description: "Total solution for vertical transportation.",
    images: ["/og-home.jpg"],
  },
  twitter: { card: "summary_large_image", site: "@fujifenix" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "applicable-device": "pc,mobile",
  },
  // Canonical + hreflang are declared per page. Declaring a canonical here
  // would be inherited by every route that does not override it (e.g. /cta),
  // pointing those pages at the homepage.
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} h-full antialiased scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-sans bg-white text-[#0F172A] selection:bg-[#0047BB] selection:text-white overflow-x-hidden"
        suppressHydrationWarning
      >
        {/* Global animated white background (behind everything, subtle) */}
        <AnimatedWhiteBackground />

        {/* Performance: Preconnect hints (next/font self-hosts the fonts,
            so no Google Fonts preconnects are needed) */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />

        {/* PWA (Phase D) — admin installable + offline shell */}
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#0047BB" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/favicon.png" />

        {/* Structured Data — Global */}
        <StructuredData schema={organizationSchema()} />
        <StructuredData schema={localBusinessSchema()} />
        <StructuredData schema={websiteSchema()} />

        {/* Google Tag Manager — container GTM-T327GH45. Loaded after hydration so
            blocked/slow third-party scripts (common in China) do not block rendering. */}
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtm(){dataLayer.push(arguments);}
            gtm('js', new Date());
            gtm('gtm.load', 'GTM-T327GH45');
          `}
        </Script>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T327GH45"
        />
        <MetaPixel />

        {/* Override removeChild BEFORE React mounts */}
        <Script id="google-translate-patch" strategy="beforeInteractive">{`
          (function() {
            var orig = Node.prototype.removeChild;
            Node.prototype.removeChild = function(child) {
              try { return orig.call(this, child); } catch(e) { return child; }
            };
            function hideTranslateBanner() {
              var banners = document.querySelectorAll('iframe.goog-te-banner-frame, iframe[class*="goog-te-banner-frame"]');
              banners.forEach(function(banner) {
                banner.style.setProperty('display', 'none', 'important');
                banner.style.setProperty('visibility', 'hidden', 'important');
              });
              document.documentElement.style.setProperty('top', '0', 'important');
              if (document.body) document.body.style.setProperty('top', '0', 'important');
            }
            hideTranslateBanner();
            new MutationObserver(hideTranslateBanner).observe(document.documentElement, { childList: true, subtree: true });
          })();
        `}</Script>
        <PageLoader />
        <Navbar />
        <main className="flex-1 flex flex-col">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingCTA />
        <CountrySuggestion />

      </body>
    </html>
  );
}
