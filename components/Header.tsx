"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b border-[#e5e7eb] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <img
              src="/arab-bank-logo.png"
              alt="Arab Bank"
              className="h-12 w-auto"
            />
            <div className="hidden md:block">
              <h1 className="text-lg font-semibold text-[#1a1a1a]">
                CreditX
              </h1>
              <p className="text-sm text-ab-gray">
                Credit Application System
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/portfolio"
              className="px-4 py-2 bg-[#f9fafb] text-[#1a1a1a] text-xs font-medium rounded-lg border border-[#d1d5db] hover:bg-[#f3f4f6] transition-all"
            >
              Portfolio
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
