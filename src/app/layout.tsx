import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FORMA® Studio — Creative Design & Digital Engineering Agency",
  description:
    "FORMA® Studio is an independent creative agency crafting bold brand identities, editorial web experiences, custom development, and digital strategy for category leaders.",
  keywords: [
    "FORMA Studio",
    "creative agency",
    "branding agency",
    "web design",
    "digital strategy",
    "Next.js development",
    "editorial design",
  ],
  authors: [{ name: "FORMA® Studio" }],
  openGraph: {
    title: "FORMA® Studio — Creative Design & Digital Engineering Agency",
    description:
      "Independent creative agency shaping culture through bold branding, editorial web design, engineering, and digital strategy.",
    type: "website",
    locale: "en_US",
    siteName: "FORMA® Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "FORMA® Studio — Creative Design & Digital Engineering Agency",
    description:
      "Independent creative agency shaping culture through bold branding, editorial web design, engineering, and digital strategy.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('forma-theme');
    var root = document.documentElement;
    if (stored === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-warm-white text-ink transition-colors duration-300 dark:bg-obsidian dark:text-warm-white">
        {children}
      </body>
    </html>
  );
}
