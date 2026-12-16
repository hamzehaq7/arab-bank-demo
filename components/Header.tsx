"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "New Application", match: ["/", "/processing", "/results"] },
  { href: "/portfolio", label: "Portfolio", match: ["/portfolio"] },
];

export default function Header() {
  const pathname = usePathname();
  const normalized = pathname.replace(/\/$/, "") || "/";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3" aria-label="CreditX home">
            <img src="/arab-bank-logo.png" alt="Arab Bank" width={112} height={36} className="h-9 w-auto" />
            <span aria-hidden className="hidden h-6 w-px bg-line sm:block" />
            <span className="hidden flex-col leading-tight sm:flex">
              <span translate="no" className="text-sm font-semibold tracking-tight text-ink">
                CreditX
              </span>
              <span className="text-[11px] text-muted">SME Credit Decisioning</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => {
              const active = item.match.includes(normalized);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span aria-hidden className="absolute inset-x-3 -bottom-[14px] h-0.5 rounded-full bg-brand" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <nav aria-label="Main mobile" className="flex md:hidden">
            <Link
              href={normalized === "/portfolio" ? "/" : "/portfolio"}
              className="rounded-md px-2 py-1.5 text-sm font-medium text-muted hover:text-ink"
            >
              {normalized === "/portfolio" ? "New Application" : "Portfolio"}
            </Link>
          </nav>
          <div className="hidden text-right leading-tight sm:block">
            <p className="text-[13px] font-medium text-ink">Credit Officer</p>
            <p className="text-[11px] text-muted">Corporate Banking · Amman</p>
          </div>
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white"
          >
            CO
          </span>
        </div>
      </div>
    </header>
  );
}
