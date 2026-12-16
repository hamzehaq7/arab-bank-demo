"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge, Card, buttonStyles, decisionLabel, decisionTone } from "@/components/ui";
import { formatCurrencyNoDecimals } from "@/lib/formatters";

type Status = "APPROVED" | "REVIEW" | "REJECTED";

const SECTORS = ["Technology", "Manufacturing", "Trade", "Healthcare", "Construction", "Logistics"];

const COMPANIES: Array<[string, string]> = [
  ["Jordan Tech Solutions", "Technology"], ["Amman Digital Innovations", "Technology"],
  ["Petra Trading Co.", "Trade"], ["Golden Falcon Construction", "Construction"],
  ["Jordan Pharmaceuticals", "Healthcare"], ["Al-Haramain Transport", "Logistics"],
  ["Amman Valley Manufacturing", "Manufacturing"], ["Royal Jordan Logistics", "Logistics"],
  ["Dead Sea Minerals Trading", "Trade"], ["Aqaba Freight Services", "Logistics"],
  ["Zarqa Steel Works", "Manufacturing"], ["Irbid Medical Supplies", "Healthcare"],
  ["Madaba Textiles", "Manufacturing"], ["Jerash Food Industries", "Manufacturing"],
  ["Levant Software House", "Technology"], ["Wadi Rum Logistics", "Logistics"],
  ["Al-Salt Packaging", "Manufacturing"], ["Karak Building Materials", "Construction"],
  ["Ajloun Agritech", "Technology"], ["Mafraq Solar Systems", "Construction"],
  ["Sweifieh Retail Group", "Trade"], ["Abdali Data Systems", "Technology"],
  ["Shmeisani Health Partners", "Healthcare"], ["Al-Balqa Engineering", "Construction"],
  ["Hashemite Cold Chain", "Logistics"], ["Jabal Amman Interiors", "Construction"],
  ["Tafila Cement Products", "Manufacturing"], ["Ma'an Transport Co.", "Logistics"],
  ["Rainbow Street Trading", "Trade"], ["Desert Bloom Foods", "Trade"],
];

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generatePortfolio() {
  const rand = mulberry32(20261217);
  const now = Date.now();
  return Array.from({ length: 48 }, (_, i) => {
    const score = Math.round(52 + rand() * 46);
    const status: Status = score >= 70 ? "APPROVED" : score >= 60 ? "REVIEW" : "REJECTED";
    const [company, sector] = COMPANIES[i % COMPANIES.length];
    return {
      id: `AB-2026-${Math.floor(rand() * 36 ** 6).toString(36).toUpperCase().padStart(6, "0")}`,
      company,
      sector,
      amount: Math.round((100 + rand() * 900) * 1000 / 5000) * 5000,
      score,
      status,
      date: new Date(now - (i * 1.8 + rand()) * 24 * 60 * 60 * 1000),
    };
  });
}

const STATUS_COLORS: Record<Status, string> = {
  APPROVED: "bg-[#17b26a]",
  REVIEW: "bg-[#f79009]",
  REJECTED: "bg-[#f04438]",
};

const FILTERS: Array<{ key: "ALL" | Status; label: string }> = [
  { key: "ALL", label: "All" },
  { key: "APPROVED", label: "Approved" },
  { key: "REVIEW", label: "Review" },
  { key: "REJECTED", label: "Declined" },
];

type Application = ReturnType<typeof generatePortfolio>[number];

export default function PortfolioPage() {
  const [applications, setApplications] = useState<Application[] | null>(null);

  useEffect(() => {
    setApplications(generatePortfolio());
  }, []);

  if (!applications) return null;
  return <PortfolioView applications={applications} />;
}

function PortfolioView({ applications }: { applications: Application[] }) {
  const [filter, setFilter] = useState<"ALL" | Status>("ALL");

  const approved = applications.filter((a) => a.status === "APPROVED");
  const approvalRate = Math.round((approved.length / applications.length) * 100);
  const avgScore = Math.round(applications.reduce((s, a) => s + a.score, 0) / applications.length);
  const exposure = approved.reduce((s, a) => s + a.amount, 0);

  const bySector = SECTORS.map((sector) => {
    const apps = applications.filter((a) => a.sector === sector);
    return {
      sector,
      total: apps.length,
      counts: {
        APPROVED: apps.filter((a) => a.status === "APPROVED").length,
        REVIEW: apps.filter((a) => a.status === "REVIEW").length,
        REJECTED: apps.filter((a) => a.status === "REJECTED").length,
      } as Record<Status, number>,
    };
  }).sort((a, b) => b.total - a.total);
  const maxSector = Math.max(...bySector.map((s) => s.total));

  const buckets = Array.from({ length: 10 }, (_, i) => {
    const lo = 50 + i * 5;
    const count = applications.filter((a) => a.score >= lo && (i === 9 ? a.score <= 100 : a.score < lo + 5)).length;
    return { lo, count };
  });
  const maxBucket = Math.max(...buckets.map((b) => b.count));

  const rows = applications.filter((a) => filter === "ALL" || a.status === filter).slice(0, 12);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="animate-rise-in flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-muted">SME Corporate Banking · Last 90 days</p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">Portfolio Overview</h1>
        </div>
        <Link href="/" className={buttonStyles({ className: "self-start sm:self-auto" })}>
          New Application
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <dl className="animate-rise-in mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line shadow-[var(--shadow-card)] [animation-delay:40ms] lg:grid-cols-5">
        <Kpi label="Applications" value={`${applications.length}`} note="+12% vs prior period" />
        <Kpi label="Approval Rate" value={`${approvalRate}%`} note={`${approved.length} approved`} />
        <Kpi label="Avg. Risk Score" value={`${avgScore}`} note="Out of 100" />
        <Kpi label="Approved Exposure" value={`JOD ${(exposure / 1_000_000).toFixed(1)}M`} note="Across all sectors" />
        <Kpi label="Avg. Decision Time" value="16s" note="vs. 4.5 days manual" highlight className="col-span-2 lg:col-span-1" />
      </dl>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card
          className="animate-rise-in [animation-delay:80ms]"
          title="Decisions by Sector"
          action={<Legend />}
        >
          <ul className="space-y-3.5">
            {bySector.map(({ sector, total, counts }) => (
              <li key={sector} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3 text-[13px]">
                <span className="truncate text-ink-2">{sector}</span>
                <div className="flex h-2.5 overflow-hidden rounded-full bg-line-soft" style={{ width: `${(total / maxSector) * 100}%` }}>
                  {(Object.keys(counts) as Status[]).map((s) =>
                    counts[s] > 0 ? (
                      <div
                        key={s}
                        title={`${decisionLabel(s)}: ${counts[s]}`}
                        className={`${STATUS_COLORS[s]} h-full border-r-2 border-surface last:border-r-0`}
                        style={{ width: `${(counts[s] / total) * 100}%` }}
                      />
                    ) : null
                  )}
                </div>
                <span className="text-right font-medium text-ink tabular-nums">{total}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          className="animate-rise-in [animation-delay:120ms]"
          title="Risk Score Distribution"
          action={<span className="text-xs text-muted">Approval threshold: 70</span>}
        >
          <div className="flex h-44 items-end gap-1.5" role="img" aria-label="Histogram of risk scores from 50 to 100">
            {buckets.map(({ lo, count }) => (
              <div key={lo} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[11px] font-medium text-muted tabular-nums opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  {count}
                </span>
                <div
                  className={`w-full rounded-t-[4px] transition-opacity duration-150 group-hover:opacity-80 ${
                    lo >= 70 ? STATUS_COLORS.APPROVED : lo >= 60 ? STATUS_COLORS.REVIEW : STATUS_COLORS.REJECTED
                  }`}
                  style={{ height: `${maxBucket ? Math.max((count / maxBucket) * 100, count ? 4 : 0) : 0}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex gap-1.5 border-t border-line-soft pt-2">
            {buckets.map(({ lo }) => (
              <span key={lo} className="flex-1 text-center text-[11px] text-subtle tabular-nums">
                {lo}
              </span>
            ))}
          </div>
        </Card>
      </div>

      <Card
        className="animate-rise-in mt-6 [animation-delay:160ms]"
        title="Recent Applications"
        action={
          <div role="radiogroup" aria-label="Filter by decision" className="inline-flex rounded-lg bg-line-soft p-0.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="radio"
                aria-checked={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`press rounded-md px-2.5 py-1 text-xs font-medium ${
                  filter === f.key ? "bg-surface text-ink shadow-[0_1px_2px_rgb(16_24_40/0.1)]" : "text-muted hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        }
        bodyClassName="p-0"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line-soft text-left text-xs text-muted">
                <th scope="col" className="px-5 py-2.5 font-medium">Company</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Sector</th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">Amount</th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">Score</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Decision</th>
                <th scope="col" className="px-5 py-2.5 text-right font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft tabular-nums">
              {rows.map((app) => (
                <tr key={app.id} className="transition-colors duration-150 hover:bg-canvas">
                  <td className="px-5 py-3">
                    <p className="font-medium text-ink">{app.company}</p>
                    <p className="font-mono text-[11px] text-subtle">{app.id}</p>
                  </td>
                  <td className="px-3 py-3 text-ink-2">{app.sector}</td>
                  <td className="px-3 py-3 text-right text-ink">{formatCurrencyNoDecimals(app.amount)}</td>
                  <td className="px-3 py-3 text-right font-medium text-ink">{app.score}</td>
                  <td className="px-3 py-3">
                    <Badge tone={decisionTone(app.status)}>{decisionLabel(app.status)}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-right text-muted">
                    {app.date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function Kpi({
  label,
  value,
  note,
  highlight,
  className = "",
}: {
  label: string;
  value: string;
  note: string;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div className={`bg-surface px-5 py-4 ${className}`}>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={`mt-1.5 text-2xl font-semibold tracking-tight tabular-nums ${highlight ? "text-brand" : "text-ink"}`}>
        {value}
      </dd>
      <p className="mt-0.5 text-xs text-muted">{note}</p>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex items-center gap-3 text-[11px] text-muted">
      {(["APPROVED", "REVIEW", "REJECTED"] as Status[]).map((s) => (
        <span key={s} className="flex items-center gap-1.5">
          <span aria-hidden className={`size-2 rounded-full ${STATUS_COLORS[s]}`} />
          {decisionLabel(s)}
        </span>
      ))}
    </div>
  );
}
