import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: "CreditX · Arab Bank",
  description: "AI-assisted SME credit decisioning for Arab Bank",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:shadow-[var(--shadow-raised)]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 text-xs text-muted sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>Regulated by the Central Bank of Jordan</span>
              <span aria-hidden className="text-line">|</span>
              <span>Member of the Jordan Deposit Insurance Corporation</span>
              <span aria-hidden className="text-line">|</span>
              <span>Demo environment · synthetic data only</span>
            </div>
            <a
              href="https://devin.ai"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-line bg-canvas py-1 pl-1 pr-3 text-ink-2 transition-colors duration-150 hover:border-[#d0d5dd] hover:text-ink md:self-auto"
            >
              <img
                src="/devin-sticker.png"
                alt=""
                width={20}
                height={18}
                className="size-5 object-contain transition-transform duration-300 ease-[var(--ease-out)] group-hover:-rotate-6"
              />
              <span>
                Built with <span translate="no" className="font-medium">Devin</span>
              </span>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
