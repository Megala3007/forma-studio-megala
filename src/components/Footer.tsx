import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Selected Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/12 bg-warm-white text-ink transition-colors duration-300 dark:border-white/10 dark:bg-obsidian dark:text-warm-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start lg:gap-12">
          {/* Brand Lockup */}
          <div className="max-w-md">
            <Link
              href="#top"
              className="inline-flex items-center gap-2.5 text-ink dark:text-warm-white"
            >
              <span className="h-3 w-3 rounded-full bg-lime ring-1 ring-ink/15 dark:ring-0" />
              <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
                FORMA<sup className="ml-0.5 text-xs font-bold">®</sup> Studio
              </span>
            </Link>
            <p className="mt-4 text-sm leading-[1.65] text-stone dark:text-warm-white/65">
              Independent creative agency crafting enduring brands, digital
              flagships, and strategic clarity for ambitious teams worldwide.
            </p>
          </div>

          {/* Navigation & Social */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone dark:text-warm-white/45">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center text-sm text-ink/80 transition-colors hover:text-ink dark:text-warm-white/80 dark:hover:text-lime"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone dark:text-warm-white/45">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[36px] items-center gap-1 text-sm text-ink/80 transition-colors hover:text-ink dark:text-warm-white/80 dark:hover:text-lime"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-stone transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink dark:text-warm-white/40 dark:group-hover:text-lime" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone dark:text-warm-white/45">
                Top
              </p>
              <Link
                href="#top"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-obsidian hover:bg-lime hover:text-obsidian dark:border-white/15 dark:text-warm-white dark:hover:border-lime dark:hover:bg-transparent dark:hover:text-lime"
              >
                Back to Top
                <ArrowUp className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink/12 pt-8 text-xs text-stone sm:mt-14 sm:flex-row sm:items-center dark:border-white/10 dark:text-warm-white/50">
          <p>© {new Date().getFullYear()} FORMA® Studio. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.16em]">
            Branding · Web Design · Development · Strategy
          </p>
        </div>
      </div>
    </footer>
  );
}
