import Link from "next/link";
import {
  getMarket,
  getPriorityMarkets,
  marketPath,
  marketPriorityLabel,
} from "@/lib/markets";
import {
  MANUFACTURING_BASE_MARKET,
  PRIORITY_TIER_COPY,
  PRIORITY_TIER_MARKETS,
  priorityMarketHref,
} from "@/lib/market-priority";

/**
 * Priority markets band on the home page.
 *
 * Highlights the China manufacturing base (/cn) alongside Tier 1, Tier 2 and
 * Tier 3 priority export markets so every key market is one click from home.
 */
export default function PriorityMarkets() {
  const china = getMarket(MANUFACTURING_BASE_MARKET.slug);
  const tier1 = getPriorityMarkets(1);

  return (
    <section id="markets" className="border-t border-slate-200 bg-white section-gap">
      <div className="container-gutter">
        <div className="mb-8 flex items-center gap-3">
          <div className="h-px w-8 bg-[#0047BB]" />
          <span className="eyebrow text-[#0047BB]">PRIORITY MARKETS</span>
        </div>

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            className="heading text-[#0f172a]"
            style={{ fontSize: "var(--fs-h2)" }}
          >
            TARGETED FOR
            <br />
            <span className="text-[#0047BB]">GLOBAL &amp; CHINA GROWTH</span>
          </h2>
          <p className="body-text max-w-md text-slate-500">
            Engineered and manufactured in Shanghai, China, with priority export
            supply across South Asia, the Gulf, Africa and Asia-Pacific.
          </p>
        </div>

        {china ? (
          <div className="mb-px border border-slate-200 bg-[#071324] p-6 text-white md:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-[#60a5fa]">
                    MANUFACTURING BASE · {china.region}
                  </span>
                </div>
                <h3 className="heading mt-3 text-[clamp(22px,2.5vw,30px)] text-white">
                  {china.country} — Shanghai Headquarters &amp; Factory Supply
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-300">
                  {china.cities.join(" · ")} — Domestic project engineering and
                  global export manufacturing from our Jinshan, Shanghai facility.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={marketPath(china.slug)}
                  className="inline-flex items-center gap-2 bg-[#0047BB] px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#0047BB]"
                >
                  China Market Page
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/blog/elevator-manufacturer-china-shanghai"
                  className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                >
                  Shanghai Manufacturing Guide
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        <div className="grid gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {tier1.map((market) => (
            <Link
              key={market.slug}
              href={marketPath(market.slug)}
              className="group flex flex-col bg-white p-6 transition-colors duration-300 hover:bg-[#f8fafc] md:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow text-[#0047BB]">{market.region}</span>
                <span
                  aria-hidden="true"
                  className="text-[#0047BB] transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </div>
              <h3 className="heading mt-5 text-[clamp(20px,2.2vw,26px)] text-[#0f172a] transition-colors group-hover:text-[#0047BB]">
                {market.shortName}
              </h3>
              <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
                {market.cities.slice(0, 3).join(" · ")}
              </p>
              <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                {marketPriorityLabel(market)}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-2">
          {([2, 3] as const).map((tier) => {
            const copy = PRIORITY_TIER_COPY[tier];
            return (
              <div key={tier}>
                <div className="eyebrow text-[#0047BB]">{copy.eyebrow}</div>
                <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-slate-500">
                  {copy.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {PRIORITY_TIER_MARKETS[tier].map((entry) => (
                    <Link
                      key={entry.slug}
                      href={priorityMarketHref(entry.code)}
                      className="border border-slate-200 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-slate-600 transition-colors hover:border-[#0047BB] hover:text-[#0047BB]"
                    >
                      {entry.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/markets"
            className="inline-flex items-center gap-2 border-b border-[#0047BB] pb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0047BB] transition-opacity hover:opacity-70"
          >
            Explore all markets
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
