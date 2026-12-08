import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
}

const projects: ProjectItem[] = [
  {
    id: "atelier-nord",
    index: "01",
    title: "Atelier Nord",
    category: "Branding & Spatial Identity",
    year: "2024",
    summary:
      "Architectural monograph, exhibition typography, and digital portfolio for a Copenhagen spatial studio.",
    image: "/images/project-atelier.jpg",
    alt: "Atelier Nord charcoal monograph slab and limestone exhibition card with lime accent",
  },
  {
    id: "meridian-ev",
    index: "02",
    title: "Meridian EV",
    category: "Web Design & Motion",
    year: "2024",
    summary:
      "Real-time vehicle configurator, aerodynamic telemetry UI, and launch experience for an electric coupe.",
    image: "/images/project-meridian.jpg",
    alt: "Meridian EV precision wheel geometry and lime telemetry arc on dark studio backdrop",
  },
  {
    id: "sora-maison",
    index: "03",
    title: "Sora Maison",
    category: "E-Commerce & Art Direction",
    year: "2025",
    summary:
      "Editorial lookbook system and bespoke headless commerce flagship for a Kyoto sculptural object house.",
    image: "/images/project-sora.jpg",
    alt: "Sora Maison open two-page editorial lookbook spread with sculptural study and lime mark",
  },
  {
    id: "verdant-labs",
    index: "04",
    title: "Verdant Labs",
    category: "Digital Strategy & Identity",
    year: "2025",
    summary:
      "Global market positioning, packaging system, and direct-to-consumer launch strategy for a biotech skincare house.",
    image: "/images/project-verdant.jpg",
    alt: "Verdant Labs frosted glass botanical serum bottle arranged on warm travertine stone",
  },
  {
    id: "kinetic-archive",
    index: "05",
    title: "Kinetic Archive",
    category: "Branding & Editorial Web",
    year: "2026",
    summary:
      "Monographic identity system, print direction, and digital archive for an independent architecture press.",
    image: "/images/project-kinetic.jpg",
    alt: "Kinetic Archive linen architectural book and typographic poster on dark slate stone",
  },
  {
    id: "solaris-audio",
    index: "06",
    title: "Solaris Audio",
    category: "Web Design & Development",
    year: "2026",
    summary:
      "Interactive product flagship and bespoke Next.js storefront for precision-milled modular studio hardware.",
    image: "/images/project-solaris.jpg",
    alt: "Solaris Audio anodized black and brushed aluminum synthesizer hardware with lime indicators",
  },
];

const chronologicalProjects = [...projects].sort(
  (a, b) => Number(a.year) - Number(b.year),
);

export function PortfolioSection() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-ink/10 bg-warm-stone py-16 text-ink transition-colors duration-300 sm:py-24 lg:py-28 dark:border-white/10 dark:bg-obsidian dark:text-warm-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-ink/12 pb-8 sm:mb-14 sm:pb-10 lg:flex-row lg:items-end dark:border-white/10">
          <div className="max-w-2xl">
            <p className="mb-3 inline-block rounded-full bg-lime px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian dark:bg-transparent dark:p-0 dark:text-xs dark:font-normal dark:text-lime">
              02 / Selected Work
            </p>
            <h2 className="font-display text-[clamp(1.65rem,1.2rem+1.8vw,2.75rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-ink dark:text-warm-white">
              Case Studies Built for Cultural Longevity.
            </h2>
          </div>

          <Link
            href="#contact"
            className="group inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-obsidian hover:bg-lime hover:text-obsidian dark:border-white/20 dark:text-warm-white dark:hover:border-lime dark:hover:bg-transparent dark:hover:text-lime"
          >
            Commission a Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 6 Portfolio Project Cards (Ascending Chronological Order: 2024 → 2026) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {chronologicalProjects.map((project, idx) => {
            const displayIndex = String(idx + 1).padStart(2, "0");
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-ink/12 bg-warm-cream shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-obsidian dark:border-white/12 dark:bg-charcoal dark:shadow-none dark:hover:border-lime/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-white dark:bg-obsidian">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-70 dark:from-obsidian/70 dark:opacity-60 dark:group-hover:opacity-80"
                  />
                  <div className="absolute left-3.5 top-3.5 flex items-center gap-2 sm:left-4 sm:top-4">
                    <span className="rounded-full bg-warm-cream/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink backdrop-blur-sm dark:bg-obsidian/80 dark:font-normal dark:text-warm-white">
                      {displayIndex} / {project.year}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-warm-cream text-obsidian shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-lime sm:bottom-4 sm:right-4 dark:bg-warm-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 lg:p-7">
                  <div>
                    <span className="inline-block rounded-full bg-lime px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-obsidian dark:bg-transparent dark:p-0 dark:text-xs dark:font-normal dark:text-lime">
                      {project.category}
                    </span>
                    <h3 className="mt-3 font-display text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] font-bold tracking-tight text-ink transition-colors group-hover:text-obsidian dark:text-warm-white dark:group-hover:text-lime">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.65] text-stone sm:text-[0.9375rem] dark:text-warm-white/70">
                      {project.summary}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
