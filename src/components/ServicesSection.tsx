import {
  ArrowUpRight,
  Code2,
  Compass,
  Palette,
  PenTool,
  type LucideIcon,
} from "lucide-react";

interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
}

const services: ServiceItem[] = [
  {
    index: "01",
    title: "Branding",
    description:
      "Cohesive identity systems built to differentiate category leaders across every physical and digital touchpoint.",
    deliverables: ["Visual Identity", "Typography & Color", "Brand Guidelines"],
    icon: Palette,
  },
  {
    index: "02",
    title: "Web Design",
    description:
      "Editorial interfaces and tactile interactive experiences shaped with bold hierarchy, clarity, and motion.",
    deliverables: ["UI/UX Direction", "Design Systems", "Interactive Prototypes"],
    icon: PenTool,
  },
  {
    index: "03",
    title: "Development",
    description:
      "Resilient, ultra-fast web applications engineered in modern TypeScript, Next.js, and accessible frontend architecture.",
    deliverables: ["Next.js Engineering", "Headless CMS", "Performance & SEO"],
    icon: Code2,
  },
  {
    index: "04",
    title: "Digital Strategy",
    description:
      "Sharp positioning, product roadmaps, and conversion-focused narratives that turn attention into measurable growth.",
    deliverables: ["Market Positioning", "Content Strategy", "Launch Architecture"],
    icon: Compass,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-ink/10 bg-warm-cream py-16 text-ink transition-colors duration-300 sm:py-24 lg:py-28 dark:border-white/10 dark:bg-warm-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 border-b border-ink/12 pb-8 sm:mb-14 sm:pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-stone">
              01 / Capabilities
            </p>
            <h2 className="font-display text-[clamp(1.65rem,1.2rem+1.8vw,2.75rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-ink">
              Four Disciplines. One Unified Standard.
            </h2>
          </div>
          <p className="max-w-md text-[0.95rem] leading-[1.65] text-stone sm:text-base">
            From early brand positioning to production deployment, our studio
            works as an integrated partner without handoff friction.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex flex-col justify-between rounded-2xl border border-ink/12 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-obsidian hover:bg-obsidian hover:text-warm-white hover:shadow-xl sm:p-7 dark:bg-warm-cream"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between sm:mb-8">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-stone transition-colors group-hover:text-lime">
                      {service.index}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/10 bg-warm-white text-ink transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-obsidian">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-[clamp(1.25rem,1.1rem+0.4vw,1.45rem)] font-bold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-stone transition-colors group-hover:text-warm-white/75 sm:text-[0.9375rem]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-ink/10 pt-5 transition-colors group-hover:border-white/15 sm:mt-8">
                  <ul className="flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/12 px-2.5 py-1 font-mono text-[11px] text-stone transition-colors group-hover:border-white/15 group-hover:text-warm-white/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink/75 transition-colors group-hover:text-lime">
                    <span>Explore Scope</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
