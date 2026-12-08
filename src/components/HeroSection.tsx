import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";

const studioMetrics = [
  { value: "48+", label: "Global Brand & Web Launches" },
  { value: "14", label: "International Design Honors" },
  { value: "04", label: "Integrated Core Disciplines" },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-warm-white bg-editorial-grid pt-12 pb-16 text-ink transition-colors duration-300 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 dark:bg-obsidian dark:text-warm-white"
    >
      {/* Subtle architectural radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-10%] h-[360px] w-[360px] rounded-full bg-lime/25 blur-[130px] dark:bg-lime/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[280px] w-[280px] rounded-full bg-ink/[0.03] blur-[110px] dark:bg-white/[0.03]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Editorial Meta Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-5 sm:mb-12 sm:pb-6 dark:border-white/10">
          <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-lime px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-obsidian dark:border-lime/30 dark:bg-lime/10 dark:font-normal dark:text-lime">
              <Sparkles className="h-3.5 w-3.5" />
              FORMA® Studio
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone sm:text-xs dark:text-warm-white/55">
              Independent Creative Agency
            </span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-stone sm:text-xs dark:text-warm-white/65">
            <span className="h-2 w-2 rounded-full bg-lime ring-1 ring-ink/15 dark:ring-0" />
            Zürich · New York · Remote
          </div>
        </div>

        {/* Display Headline & Tagline */}
        <div className="max-w-4xl">
          <h1 className="font-display text-[clamp(2rem,1.25rem+3vw,4rem)] font-extrabold uppercase leading-[1.04] tracking-tight break-words">
            We Craft Bold{" "}
            <span className="inline-block rounded-md bg-lime px-2 py-0.5 text-obsidian dark:bg-transparent dark:p-0 dark:text-lime">
              Digital Identities
            </span>{" "}
            That Command Attention.
          </h1>

          <div className="mt-6 flex flex-col gap-7 sm:mt-8 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-[clamp(0.95rem,0.9rem+0.25vw,1.1rem)] leading-[1.65] text-stone dark:text-warm-white/75">
              FORMA® Studio partners with ambitious founders and cultural brands
              to build unmistakable visual systems, editorial websites, and
              precision-engineered digital products.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="#work"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-lime px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-obsidian ring-1 ring-ink/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-lime-hover sm:w-auto dark:ring-0"
              >
                View Our Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="#services"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-ink transition-colors duration-200 hover:border-obsidian hover:bg-obsidian hover:text-warm-white sm:w-auto dark:border-white/20 dark:text-warm-white dark:hover:border-lime dark:hover:bg-transparent dark:hover:text-lime"
              >
                Our Services
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Studio Metrics */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-ink/12 pt-8 sm:mt-16 sm:grid-cols-3 sm:pt-10 lg:mt-20 dark:border-white/10">
          {studioMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <span className="font-display text-[clamp(1.65rem,1.35rem+1vw,2.25rem)] font-bold tracking-tight text-ink dark:text-warm-white">
                {metric.value}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone sm:text-xs dark:text-warm-white/55">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
