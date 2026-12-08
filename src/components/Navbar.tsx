"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleToggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const nextTheme = isDark ? "light" : "dark";

    if (isDark) {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }

    try {
      localStorage.setItem("forma-theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-warm-cream/90 backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-obsidian/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-6 lg:px-10">
        <Link
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2 text-ink transition-opacity hover:opacity-90 dark:text-warm-white"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-lime ring-1 ring-ink/15 transition-transform duration-300 group-hover:scale-125 dark:ring-0" />
          <span className="font-display text-base font-extrabold tracking-tight sm:text-lg">
            FORMA<sup className="ml-0.5 text-[10px] font-bold">®</sup>
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-stone sm:inline dark:text-warm-white/50">
            Studio
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-ink/75 transition-colors hover:text-ink dark:text-warm-white/75 dark:hover:text-lime"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Theme Toggle (Desktop & Mobile) */}
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label="Toggle light and dark theme"
            title="Switch Light / Dark Mode"
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-ink/15 bg-warm-white p-1 transition-colors hover:border-ink/40 dark:border-white/15 dark:bg-charcoal dark:hover:border-lime/50"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime text-obsidian transition-colors dark:bg-transparent dark:text-warm-white/55">
              <Sun className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent text-stone transition-colors dark:bg-lime dark:text-obsidian">
              <Moon className="h-3.5 w-3.5" />
            </span>
          </button>

          <Link
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-obsidian ring-1 ring-ink/10 transition-all duration-200 hover:bg-lime-hover md:inline-flex dark:ring-0"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-lime md:hidden dark:border-white/15 dark:text-warm-white dark:hover:border-lime dark:hover:bg-transparent dark:hover:text-lime"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/10 bg-warm-cream px-4 pb-6 pt-3 transition-colors md:hidden dark:border-white/10 dark:bg-obsidian">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between border-b border-ink/10 py-3 text-base font-medium text-ink/90 transition-colors hover:text-ink dark:border-white/10 dark:text-warm-white/85 dark:hover:text-lime"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-stone dark:text-warm-white/40" />
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-semibold text-obsidian ring-1 ring-ink/10 transition-colors hover:bg-lime-hover dark:ring-0"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
