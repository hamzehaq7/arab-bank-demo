"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  CircleCheck,
  CircleX,
  Copy,
  Download,
  FileQuestion,
  Printer,
  Send,
  TriangleExclamationPoint,
} from "lucide-react";
import FlowSteps from "@/components/FlowSteps";
import { Badge, Card, buttonStyles, decisionTone, type Tone } from "@/components/ui";
import type { RiskAssessment, generateDynamicApplicant } from "@/lib/dynamic-data";
import { buildMemo, memoToText } from "@/lib/memo";
import { formatCurrencyNoDecimals, formatTimestamp } from "@/lib/formatters";

type Applicant = ReturnType<typeof generateDynamicApplicant>;

const toneStyles: Record<Tone, { ring: string; text: string; soft: string; stroke: string }> = {
  success: { ring: "ring-success-line", text: "text-success", soft: "bg-success-soft", stroke: "#12b76a" },
  warning: { ring: "ring-warning-line", text: "text-warning", soft: "bg-warning-soft", stroke: "#f79009" },
  danger: { ring: "ring-danger-line", text: "text-danger", soft: "bg-danger-soft", stroke: "#f04438" },
  neutral: { ring: "ring-line", text: "text-ink-2", soft: "bg-line-soft", stroke: "#98a2b3" },
  brand: { ring: "ring-[#c7d2fe]", text: "text-brand", soft: "bg-brand-soft", stroke: "#1a3fd6" },
};

const DECISION_COPY = {
  APPROVE: { title: "Recommend Approval", body: "The application meets Arab Bank SME credit policy. Proceed with the proposed terms." },
  REVIEW: { title: "Refer for Manual Review", body: "The application is within appetite but needs a credit officer to review flagged factors." },
  DECLINE: { title: "Recommend Decline", body: "The application falls outside current SME credit appetite based on the weighted score." },
} as const;

export default function ResultsPage() {
  const [loaded, setLoaded] = useState(false);
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [risk, setRisk] = useState<RiskAssessment | null>(null);
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [copied, setCopied] = useState(false);
  const [referred, setReferred] = useState(false);

  useEffect(() => {
    const storedApplicant = localStorage.getItem("applicantData");
    const storedRisk = localStorage.getItem("riskAssessment");
    if (storedApplicant && storedRisk) {
      setApplicant(JSON.parse(storedApplicant));
      setRisk(JSON.parse(storedRisk));
    }
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  if (!applicant || !risk) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-line-soft text-muted">
          <FileQuestion className="size-5" aria-hidden />
        </span>
        <h1 className="mt-4 text-lg font-semibold text-ink">No Decision Yet</h1>
        <p className="mt-1.5 text-sm text-muted">Run a credit assessment to see the decision and risk memo.</p>
        <Link href="/" className={buttonStyles({ className: "mt-6" })}>
          Start New Application
        </Link>
      </div>
    );
  }

  const tone = decisionTone(risk.recommendation);
  const ts = toneStyles[tone];
  const copy = DECISION_COPY[risk.recommendation];
  const memo = buildMemo(applicant, risk, language);
  const submitted = new Date(applicant.submittedAt);
  const processed = new Date(applicant.processedAt);
  const seconds = Math.max(1, Math.round((processed.getTime() - submitted.getTime()) / 1000));

  const factorRows = [
    { label: "Years in Business", input: `${applicant.yearsInBusiness} yrs`, f: risk.factors.yearsInBusiness },
    { label: "Profit Margin", input: `${(applicant.financials.profitMargin * 100).toFixed(0)}%`, f: risk.factors.profitMargin },
    { label: "Debt Ratio", input: `${(applicant.financials.debtRatio * 100).toFixed(1)}%`, f: risk.factors.debtRatio },
    { label: "Payment History", input: `${(applicant.tradeReferences.onTimePaymentRate * 100).toFixed(0)}%`, f: risk.factors.paymentHistory },
    { label: "Trade References", input: `${applicant.tradeReferences.count}`, f: risk.factors.tradeReferences },
  ];

  const downloadMemo = () => {
    const blob = new Blob([memoToText(memo)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${applicant.applicationId}-risk-memo-${language}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyMemo = async () => {
    await navigator.clipboard.writeText(memoToText(memo));
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const DecisionIcon = tone === "success" ? CircleCheck : tone === "warning" ? TriangleExclamationPoint : CircleX;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <FlowSteps current={2} />

      <div className="animate-rise-in mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-xs text-muted tabular-nums" translate="no">
            {applicant.applicationId}
          </p>
          <h1 className="mt-1.5 truncate text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
            {applicant.company}
          </h1>
          <p className="mt-1.5 text-sm text-muted tabular-nums">
            Submitted {formatTimestamp(submitted)} · Assessed in {seconds}s
          </p>
        </div>
        <div className="no-print flex gap-2">
          <button type="button" onClick={() => window.print()} className={buttonStyles({ variant: "secondary" })}>
            <Printer className="size-4" aria-hidden />
            Print
          </button>
          <button type="button" onClick={downloadMemo} className={buttonStyles()}>
            <Download className="size-4" aria-hidden />
            Download Memo
          </button>
        </div>
      </div>

      {/* Decision summary */}
      <section
        aria-label="Credit decision"
        className="animate-rise-in mt-6 overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card)] [animation-delay:40ms]"
      >
        <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center">
          <ScoreRing score={risk.score} stroke={ts.stroke} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold ring-1 ring-inset ${ts.soft} ${ts.text} ${ts.ring}`}>
                <DecisionIcon className="size-4" aria-hidden />
                {risk.recommendation.charAt(0) + risk.recommendation.slice(1).toLowerCase()}
              </span>
              <Badge tone="neutral" dot={false}>
                {risk.riskCategory} Risk
              </Badge>
              <Badge tone="neutral" dot={false}>
                <span className="tabular-nums">
                  Confidence {risk.confidenceMin}–{risk.confidenceMax}
                </span>
              </Badge>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">{copy.title}</h2>
            <p className="mt-1 max-w-xl text-sm text-muted text-pretty">{copy.body}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 divide-line-soft border-t border-line-soft bg-canvas/60 md:grid-cols-4 md:divide-x">
          <Term label="Facility Amount" value={formatCurrencyNoDecimals(applicant.requestedCredit)} />
          <Term label="Interest Rate" value={risk.terms.interestRate} />
          <Term label="Tenure" value={risk.terms.tenure} />
          <Term label="Covenants" value={risk.terms.covenants} small />
        </dl>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <Card
            className="animate-rise-in [animation-delay:80ms]"
            title="Score Breakdown"
            description="Each factor is normalized to 0–1, then weighted"
            bodyClassName="p-0"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line-soft text-left text-xs text-muted">
                    <th scope="col" className="px-5 py-2.5 font-medium">Factor</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">Input</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">Weight</th>
                    <th scope="col" className="hidden px-3 py-2.5 font-medium sm:table-cell">Factor Score</th>
                    <th scope="col" className="px-5 py-2.5 text-right font-medium">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-soft tabular-nums">
                  {factorRows.map(({ label, input, f }) => (
                    <tr key={label}>
                      <th scope="row" className="px-5 py-3 text-left font-medium text-ink">{label}</th>
                      <td className="px-3 py-3 text-right text-ink-2">{input}</td>
                      <td className="px-3 py-3 text-right text-muted">{Math.round(f.weight * 100)}%</td>
                      <td className="hidden px-3 py-3 sm:table-cell">
                        <div className="flex items-center gap-2.5">
                          <div className="h-1.5 w-full min-w-16 overflow-hidden rounded-full bg-line-soft">
                            <div
                              className="h-full origin-left rounded-full bg-brand"
                              style={{ transform: `scaleX(${f.score})` }}
                            />
                          </div>
                          <span className="w-8 text-right text-xs text-muted">{f.score.toFixed(2)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-right font-medium text-ink">
                        {(f.score * f.weight * 100).toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-line bg-canvas/60">
                    <th scope="row" colSpan={2} className="px-5 py-3 text-left font-semibold text-ink">
                      Weighted Score
                    </th>
                    <td className="px-3 py-3 text-right text-muted tabular-nums">100%</td>
                    <td className="hidden sm:table-cell" />
                    <td className="px-5 py-3 text-right font-semibold text-ink tabular-nums">{risk.score}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>

          <Card className="animate-rise-in [animation-delay:120ms]" title="Applicant & Financials" bodyClassName="p-0">
            <dl className="grid grid-cols-1 text-sm sm:grid-cols-2">
              {[
                ["Company", applicant.company],
                ["Sector", applicant.sector],
                ["Authorized Signatory", applicant.name],
                ["Commercial Reg.", applicant.registrationNumber],
                ["Annual Revenue", formatCurrencyNoDecimals(applicant.financials.annualRevenue)],
                ["Net Profit", formatCurrencyNoDecimals(applicant.financials.netProfit)],
                ["Total Debt", formatCurrencyNoDecimals(applicant.financials.totalDebt)],
                ["Existing Credit Lines", formatCurrencyNoDecimals(applicant.financials.existingCreditLines)],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line-soft px-5 py-3 sm:odd:border-r">
                  <dt className="shrink-0 text-muted">{label}</dt>
                  <dd className="truncate text-right font-medium text-ink tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-2">
          <Card
            className="animate-rise-in [animation-delay:160ms]"
            title="Risk Memo"
            description="Generated in English & Arabic"
            action={
              <div role="radiogroup" aria-label="Memo language" className="inline-flex rounded-lg bg-line-soft p-0.5">
                {(["en", "ar"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    role="radio"
                    aria-checked={language === l}
                    onClick={() => setLanguage(l)}
                    className={`press rounded-md px-2.5 py-1 text-xs font-medium ${
                      language === l ? "bg-surface text-ink shadow-[0_1px_2px_rgb(16_24_40/0.1)]" : "text-muted hover:text-ink"
                    }`}
                  >
                    {l === "en" ? "English" : "العربية"}
                  </button>
                ))}
              </div>
            }
            bodyClassName="p-0"
          >
            <article
              key={language}
              dir={language === "ar" ? "rtl" : "ltr"}
              lang={language}
              className={`animate-fade-in max-h-[460px] overflow-y-auto overscroll-contain px-5 py-4 text-[13px] leading-relaxed text-ink-2 ${
                language === "ar" ? "font-[family-name:var(--font-arabic)]" : ""
              }`}
            >
              <h3 className="text-sm font-semibold text-ink">{memo.title}</h3>
              <dl className="mt-2 space-y-0.5 text-xs">
                {memo.meta.map(([k, v]) => (
                  <div key={k} className="flex gap-1.5">
                    <dt className="text-muted">{k}:</dt>
                    <dd className="font-medium text-ink-2">{v}</dd>
                  </div>
                ))}
              </dl>
              {memo.sections.map((s) => (
                <section key={s.heading} className="mt-4 border-t border-line-soft pt-3">
                  <h4 className="text-xs font-semibold text-ink">{s.heading}</h4>
                  {s.summary && <p className="mt-1 text-pretty">{s.summary}</p>}
                  {s.items && (
                    <ul className="mt-1.5 space-y-1">
                      {s.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-subtle" />
                          <span className="tabular-nums">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>
            <footer className="no-print flex items-center justify-end gap-1 border-t border-line-soft px-3 py-2">
              <button type="button" onClick={copyMemo} className={buttonStyles({ variant: "ghost", size: "sm" })}>
                {copied ? <Check className="size-3.5 text-success" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
              <button type="button" onClick={downloadMemo} className={buttonStyles({ variant: "ghost", size: "sm" })}>
                <Download className="size-3.5" aria-hidden />
                Download
              </button>
            </footer>
          </Card>

          <Card className="no-print animate-rise-in [animation-delay:200ms]" title="Next Step">
            <p className="text-[13px] text-muted text-pretty">
              Send the decision pack to the SME credit committee for sign-off, or start a new application.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                onClick={() => setReferred(true)}
                disabled={referred}
                className={buttonStyles({ className: "flex-1 disabled:opacity-100" })}
              >
                {referred ? <Check className="size-4" aria-hidden /> : <Send className="size-4" aria-hidden />}
                <span aria-live="polite">{referred ? "Sent to Committee" : "Send to Committee"}</span>
              </button>
              <Link href="/" className={buttonStyles({ variant: "secondary", className: "flex-1" })}>
                New Application
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Term({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div className="border-line-soft px-6 py-4 max-md:odd:border-r max-md:[&:nth-child(-n+2)]:border-b">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={`mt-1 font-semibold text-ink tabular-nums ${small ? "text-sm leading-snug" : "text-lg"}`}>{value}</dd>
    </div>
  );
}

function ScoreRing({ score, stroke }: { score: number; stroke: string }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(score));
    return () => cancelAnimationFrame(id);
  }, [score]);

  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative size-28 shrink-0" role="img" aria-label={`Risk score ${score} out of 100`}>
      <svg viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#f0f2f5" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - shown / 100)}
          style={{ transition: "stroke-dashoffset 900ms var(--ease-out)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] font-semibold leading-none tracking-tight text-ink tabular-nums">{score}</span>
        <span className="mt-1 text-[11px] text-muted">of 100</span>
      </div>
    </div>
  );
}
