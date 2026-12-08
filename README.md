# FORMA® Studio

A modern, responsive creative agency homepage for **FORMA® Studio**, built with the Next.js App Router, TypeScript, Tailwind CSS, and Lucide React. Designed with a bold editorial aesthetic featuring dark obsidian and warm-white surfaces, electric lime accents (`#c8ff00`), fluid typography, and full light/dark theme support.

## Project Overview

**FORMA® Studio** is a single-page creative agency website showcasing an integrated design and engineering studio across four core disciplines—Branding, Web Design, Development, and Digital Strategy. The application uses modular React components, responsive CSS Grid layouts, accessible client-side form validation, and persistent light/dark theming without relying on external backend services.

## Features

- **Hero Section (`HeroSection`)**: Features **FORMA® Studio** branding, studio location metadata, fluid `clamp()` display typography, a concise agency tagline, `"View Our Work"` and `"Our Services"` calls to action, and three studio metric highlights.
- **Services Section (`ServicesSection`)**: Presents four service cards—**Branding**, **Web Design**, **Development**, and **Digital Strategy**—with numbered indices (`01`–`04`), Lucide icons, deliverable tags, and hover transitions.
- **Portfolio Section (`PortfolioSection`)**: Displays six case study cards arranged in ascending chronological order (`2024`, `2024`, `2025`, `2025`, `2026`, `2026`) using `next/image` with consistent `4:3` aspect ratios:
  1. `01 / 2024` — **Atelier Nord** (*Branding & Spatial Identity*)
  2. `02 / 2024` — **Meridian EV** (*Web Design & Motion*)
  3. `03 / 2025` — **Sora Maison** (*E-Commerce & Art Direction*)
  4. `04 / 2025` — **Verdant Labs** (*Digital Strategy & Identity*)
  5. `05 / 2026` — **Kinetic Archive** (*Branding & Editorial Web*)
  6. `06 / 2026` — **Solaris Audio** (*Web Design & Development*)
- **Contact Form (`ContactSection`)**: Two-column inquiry section with studio details and a validated contact form (**Name**, **Email**, and **Project Details**) featuring inline error messages, accessibility attributes (`aria-invalid`, `aria-describedby`), and a post-submission confirmation state with a reset option.
- **Responsive Navigation & Mobile Menu (`Navbar`)**: Sticky glassmorphic header with desktop anchor links (`Services`, `Work`, `Contact`), a `"Start a Project"` CTA button, and a collapsible hamburger menu drawer for mobile viewports.
- **Light & Dark Mode Toggle**: A visible `Sun` / `Moon` theme switcher in the navigation bar (accessible on both desktop and mobile) that applies light and dark color palettes across every section while preserving the lime-green accent and saving the selected preference in `localStorage` (`forma-theme`).
- **Responsive Layouts**: Adapts cleanly across mobile, tablet, and desktop breakpoints (`grid-cols-1`, `md:grid-cols-2`, and `lg:grid-cols-3` / `lg:grid-cols-4` / `lg:grid-cols-12`) with `overflow-x: clip` to prevent horizontal scrolling and comfortable touch targets (`min-h-[48px]`).
- **Smooth Scrolling & Hover Animations**: Includes CSS `scroll-behavior: smooth` (with `prefers-reduced-motion` support), sticky-header anchor offsets (`scroll-mt-20`), image zoom on hover, and subtle card/button lift effects.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org) `16.5.1` (App Router, `next/image`, `next/font/google`, `Metadata` API, Turbopack)
- **UI Library**: [React](https://react.dev) `19.3.1` & `react-dom` `19.3.1`
- **Language**: [TypeScript](https://www.typescriptlang.org) `^5`
- **Styling**: [Tailwind CSS](https://tailwindcss.com) `4.3.3` with `@tailwindcss/turbopack` `4.3.3`
- **Icons**: [Lucide React](https://lucide.dev) `^1.88.0`
- **Typography**: Google Fonts via `next/font/google` (`Syne`, `Geist`, and `Geist_Mono`)
- **Linting**: [ESLint](https://eslint.org) `^10` with `eslint-config-next` `16.5.1`

## Project Structure

```text
forma-studio/
├── public/
│   └── images/
│       ├── project-atelier.jpg
│       ├── project-kinetic.jpg
│       ├── project-meridian.jpg
│       ├── project-solaris.jpg
│       ├── project-sora.jpg
│       └── project-verdant.jpg
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css          # Tailwind v4 setup, theme tokens, smooth scroll, editorial grid
│   │   ├── layout.tsx           # Root layout, Google Fonts, SEO metadata, theme init script
│   │   └── page.tsx             # Main homepage assembling all sections
│   └── components/
│       ├── ContactSection.tsx   # Validated contact form and confirmation state
│       ├── Footer.tsx           # Footer navigation, social links, and back-to-top anchor
│       ├── HeroSection.tsx      # Hero headline, tagline, CTAs, and studio metrics
│       ├── Navbar.tsx           # Sticky navbar, mobile drawer, and Sun/Moon theme toggle
│       ├── PortfolioSection.tsx # 6 chronological case study cards with Next.js Image
│       └── ServicesSection.tsx  # 4 service cards with Lucide icons and deliverables
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

### Prerequisites

- **Node.js** (v20 or newer recommended)
- **npm** (included with Node.js)

### Local Development

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   ```

2. **Navigate into the project folder**

   ```bash
   cd forma-studio
   ```

3. **Install dependencies**

   ```bash
   npm install
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open the application**

   Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Starts the Next.js development server.
- `npm run build` — Creates an optimized production build.
- `npm run start` — Starts the production server after building.
- `npm run lint` — Runs ESLint across the project.

## Assumptions

- **Fictional Agency**: **FORMA® Studio** is a fictional creative agency created for showcase and demonstration purposes.
- **Sample Content**: All portfolio projects, metrics (`48+`, `14`, `04`), studio locations (`Zürich · New York · Remote`), and contact details (`hello@forma.studio`) are sample demonstration data.
- **Frontend-Only Contact Form**: Form validation and submission feedback are handled entirely on the client side using React state; there is no backend API route, database, or email delivery integration.
- **Placeholder Social Links**: Footer social links point to the main domains of Instagram, Behance, and LinkedIn rather than live agency profiles.

## Additional Features

Beyond the core homepage sections, this implementation includes:

- **Persistent Light & Dark Mode**: Uses Tailwind CSS v4 class-based dark variants (`@custom-variant dark`), `localStorage` persistence (`forma-theme`), and a pre-hydration initialization script in `src/app/layout.tsx` to apply the saved theme before first paint without hydration mismatches.
- **Fluid Responsive Typography**: Uses CSS `clamp()` sizing on headings and body text for smooth scaling from `375px` mobile screens up to `1440px+` desktop displays.
- **SEO & Social Metadata**: Configures title, description, keywords, Open Graph tags, Twitter card metadata, and robots directives via the Next.js `Metadata` API in `src/app/layout.tsx`.
- **Accessibility & Motion Care**: Includes ARIA attributes on form fields and menus, `aria-live="polite"` submission announcements, keyboard/touch-friendly control sizing, and `prefers-reduced-motion` support for scrolling.

## Deployment

This Next.js project can be deployed directly on [Vercel](https://vercel.com):

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your repository—Vercel automatically detects Next.js and configures the build command (`npm run build`) and output directory.
4. Click **Deploy** to publish the live site.

## Author

- **GitHub**: [https://github.com/Megala3007](https://github.com/Megala3007)
