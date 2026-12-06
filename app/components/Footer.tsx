"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/app/data/content";
import {
  MANUFACTURING_BASE_MARKET,
  PRIORITY_TIER_MARKETS,
  priorityMarketHref,
} from "@/lib/market-priority";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import WeChatQRButton from "./WeChatQR";

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/cta") return null;

  const companyLinks = [
    { label: "About Fuji Fenix", href: "/about" },
    { label: "Our Products", href: "/products" },
    { label: "Global Markets", href: "/markets" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Projects", href: "/projects" },
    { label: "Blog & Guides", href: "/blog" },
  ];

  return (
    <footer className="bg-[#071324] text-white overflow-hidden border-t border-white/10">
      {/* Brand block */}
      <div className="px-6 md:px-10 lg:px-14 pt-20 pb-14 border-b border-white/5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <Logo animate={false} />
            <div
              className="display text-white/6 select-none leading-none mt-6"
              style={{ fontSize: "clamp(40px, 6.5vw, 88px)" }}
            >
              FUJI FENIX
            </div>
            <div className="eyebrow text-[#0047BB] mb-3">FUJI FENIX ELEVATOR</div>
            <p className="text-slate-400 max-w-sm" style={{ fontSize: "14px", lineHeight: "1.7" }}>
              Combining advanced technology with precision engineering to deliver world-class vertical
              transportation systems.
            </p>
            <div className="mt-8">
              <div className="eyebrow text-slate-500 mb-4" style={{ fontSize: "10px" }}>
                FOLLOW FUJI FENIX
              </div>
              <SocialLinks variant="dark" />
            </div>
          </div>

          <Link
            href="/cta"
            className="group inline-flex items-center gap-3 border border-white/20 hover:border-[#0047BB] eyebrow text-white hover:text-[#0047BB] px-8 py-4 transition-all duration-300 self-start md:self-auto flex-shrink-0"
          >
            START A PROJECT
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>

      {/* Columns */}
      <div className="px-6 md:px-10 lg:px-14 py-14 grid grid-cols-2 md:grid-cols-3 gap-10 border-b border-white/5">
        <div>
          <div className="eyebrow text-[#0047BB] mb-6">COMPANY</div>
          <ul className="space-y-3">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                  style={{ fontSize: "14px" }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow text-[#0047BB] mb-6">SERVICES</div>
          <ul className="space-y-3">
            {[
              { label: "Manufacturing & Supply", href: "/services/elevator-manufacturing-supply" },
              { label: "Installation & Commissioning", href: "/services/elevator-installation-commissioning" },
              { label: "Modernization & Upgrades", href: "/services/elevator-modernization" },
              { label: "Maintenance & Servicing", href: "/services/elevator-maintenance" },
              { label: "Repair & 24/7 Response", href: "/services/elevator-repair" },
              { label: "Design Consultation", href: "/services/elevator-design-consultation" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                  style={{ fontSize: "14px" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="eyebrow text-[#0047BB] mb-6">CONTACT</div>
          <ul className="space-y-3">
            <li className="text-slate-400" style={{ fontSize: "14px" }}>
              Shanghai, China
            </li>
            <li>
              <a
                href={CONTACT.phoneHref}
                className="text-slate-400 hover:text-white transition-colors duration-200"
                style={{ fontSize: "14px" }}
              >
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.emailHref}
                className="text-slate-400 hover:text-white transition-colors duration-200"
                style={{ fontSize: "14px" }}
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="pt-2">
              <WeChatQRButton variant="dark" label="WECHAT" className="!px-4 !py-2.5" />
            </li>
          </ul>
        </div>
      </div>

      {/* Priority markets */}
      <div className="px-6 md:px-10 lg:px-14 py-8 border-b border-white/5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="eyebrow text-slate-500 text-[10px]">KEY MARKETS</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {[MANUFACTURING_BASE_MARKET, ...PRIORITY_TIER_MARKETS[1]].map((market) => (
              <Link
                key={market.slug}
                href={priorityMarketHref(market.code)}
                className="text-slate-400 hover:text-white transition-colors duration-200"
                style={{ fontSize: "12px" }}
              >
                {market.shortName}
              </Link>
            ))}
            <Link
              href="/markets"
              className="eyebrow text-[#60a5fa] text-[10px] hover:text-white transition-colors duration-200"
            >
              ALL MARKETS &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-6 md:px-10 lg:px-14 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="eyebrow text-slate-600 text-[10px]">
          © {new Date().getFullYear()} FUJI FENIX ELEVATOR. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center gap-4">
          <span className="eyebrow text-slate-600 text-[10px]">SHANGHAI · CHINA</span>
          <div className="w-px h-3 bg-slate-700" />
          <span className="eyebrow text-[#0047BB] text-[10px]">{CONTACT.phone}</span>
        </div>
      </div>

      {/* Development credit */}
      <div className="px-6 md:px-10 lg:px-14 py-6 border-t border-white/5">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p
            className="text-center text-slate-500 sm:text-left"
            style={{ fontSize: "12px" }}
          >
            <span className="eyebrow mr-2 text-slate-500 text-[10px]">
              DEVELOPED BY
            </span>
            <Link
              href="/developers/yusra-ateeq"
              className="text-slate-300 hover:text-white transition-colors duration-200"
              aria-label="Yusra Ateeq developer profile"
            >
              Yusra Ateeq
            </Link>
            <span className="text-slate-600"> and </span>
            <Link
              href="/developers/syed-mujtaba-abbas"
              className="text-slate-300 hover:text-white transition-colors duration-200"
              aria-label="Syed Mujtaba Abbas developer profile"
            >
              Syed Mujtaba Abbas
            </Link>
          </p>
          <Link
            href="/developers"
            className="eyebrow text-[#60a5fa] text-[10px] hover:text-white transition-colors duration-200"
          >
            DEVELOPER DETAILS &rarr;
          </Link>
        </div>
      </div>

      {/* Zanderio AI chat widget */}
      <Script
        src="https://cdn.zanderio.ai/widget/loader.js"
        data-id="wdg_VsNSec0hfmhmQSJqXz1M9Rf5"
        strategy="afterInteractive"
      />
    </footer>
  );
}
