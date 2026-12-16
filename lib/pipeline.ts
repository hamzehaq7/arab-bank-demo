import type { RiskAssessment, generateDynamicApplicant } from "@/lib/dynamic-data";

type Applicant = ReturnType<typeof generateDynamicApplicant>;

export type Phase = "extract" | "verify" | "assess";

export interface PipelineStep {
  id: string;
  phase: Phase;
  name: string;
  action: string;
  fields: Array<[label: string, value: string, flag?: "pass" | "fail"]>;
  reasoning: string;
  duration: number;
}

export const PHASES: Record<Phase, string> = {
  extract: "Document Extraction",
  verify: "Verification & Policy",
  assess: "Risk Assessment",
};

const jod = (n: number) => `JOD ${Math.round(n).toLocaleString("en-US")}`;
const pct = (n: number, digits = 0) => `${(n * 100).toFixed(digits)}%`;

export function buildPipeline(a: Applicant, risk: RiskAssessment): PipelineStep[] {
  const f = a.financials;
  const t = a.tradeReferences;

  const rules = [
    { name: "Years in business", value: `${a.yearsInBusiness} yrs`, limit: "min 3", pass: a.yearsInBusiness >= 3 },
    { name: "Debt-to-revenue", value: pct(f.debtRatio, 1), limit: "max 30%", pass: f.debtRatio <= 0.3 },
    { name: "Profit margin", value: pct(f.profitMargin), limit: "min 10%", pass: f.profitMargin >= 0.1 },
    { name: "Trade references", value: `${t.count}`, limit: "min 2", pass: t.count >= 2 },
    { name: "On-time payments", value: pct(t.onTimePaymentRate), limit: "min 90%", pass: t.onTimePaymentRate >= 0.9 },
  ];
  const passed = rules.filter((r) => r.pass).length;

  return [
    {
      id: "cr",
      phase: "extract",
      name: "Commercial Registration",
      action: "Extracting company name, registration number & paid-up capital",
      fields: [
        ["Company", a.company],
        ["Registration", a.registrationNumber],
        ["Paid-up capital", "JOD 50,000"],
      ],
      reasoning: `${a.company} is properly registered with valid capital. The ${a.sector} sector is eligible for SME credit products.`,
      duration: 1100,
    },
    {
      id: "id",
      phase: "extract",
      name: "National ID",
      action: "Extracting signatory name, national ID & date of birth",
      fields: [
        ["Signatory", a.name],
        ["National ID", a.nationalId],
        ["Date of birth", "14/05/1985"],
      ],
      reasoning: `Identity of ${a.name} verified against the national registry. No sanctions or PEP watchlist matches found.`,
      duration: 900,
    },
    {
      id: "fs",
      phase: "extract",
      name: "Financial Statements",
      action: "Extracting revenue, profitability & leverage",
      fields: [
        ["Revenue", jod(f.annualRevenue)],
        ["Profit margin", pct(f.profitMargin)],
        ["Debt ratio", pct(f.debtRatio, 1)],
      ],
      reasoning: `Revenue of ${jod(f.annualRevenue)} across ${a.yearsInBusiness} years of operation. Profit margin of ${pct(f.profitMargin)} ${f.profitMargin >= 0.1 ? "meets" : "falls below"} the 10% industry benchmark.`,
      duration: 1500,
    },
    {
      id: "bs",
      phase: "extract",
      name: "Bank Statement",
      action: "Analyzing 6 months of cash flow & balances",
      fields: [
        ["Avg. balance", jod(f.annualRevenue * 0.08)],
        ["Cash flow", "Positive"],
        ["Overdrafts", "None"],
      ],
      reasoning: "Operating cash flow is healthy and average balances are consistent with reported revenue. No negative-balance events in the 6-month window.",
      duration: 1200,
    },
    {
      id: "tax",
      phase: "extract",
      name: "Income Tax Return",
      action: "Verifying tax compliance & taxable income",
      fields: [
        ["Taxable income", jod(f.netProfit)],
        ["Tax due", jod(f.netProfit * 0.14)],
        ["Status", "Compliant"],
      ],
      reasoning: "No outstanding tax liabilities. Declared income reconciles with the audited financial statements.",
      duration: 1000,
    },
    {
      id: "inv",
      phase: "extract",
      name: "Trade Invoices",
      action: "Extracting client relationships & payment terms",
      fields: [
        ["Key client", "Al-Faisal Trading"],
        ["Terms", "Net 30"],
        ["Markets", t.regions.join(", ")],
      ],
      reasoning: `Active client relationships across ${t.regions.join(", ")}. Net 30 terms are standard for the sector.`,
      duration: 1000,
    },
    {
      id: "bp",
      phase: "extract",
      name: "Business Plan",
      action: "Analyzing projections & growth strategy",
      fields: [
        ["Growth target", "+25% YoY"],
        ["3-yr revenue", jod(f.annualRevenue * 1.5)],
      ],
      reasoning: `Growth projections are realistic relative to sector trends, and ${a.yearsInBusiness} years of operating history support the assumptions.`,
      duration: 1300,
    },
    {
      id: "ref",
      phase: "extract",
      name: "Trade Reference Letter",
      action: "Verifying payment history & relationship length",
      fields: [
        ["On-time rate", pct(t.onTimePaymentRate)],
        ["References", `${t.count}`],
        ["Relationship", "3 years"],
      ],
      reasoning: `On-time payment rate of ${pct(t.onTimePaymentRate)} ${t.onTimePaymentRate >= 0.9 ? "exceeds" : "is below"} the 90% threshold, supported by ${t.count} trade references.`,
      duration: 900,
    },
    {
      id: "integrity",
      phase: "verify",
      name: "Document Integrity",
      action: "Checking formats, signatures & official stamps",
      fields: [
        ["Documents", `${a.documents.length} of ${a.documents.length}`],
        ["Signatures", "Valid"],
        ["Tampering", "None detected"],
      ],
      reasoning: `All ${a.documents.length} required documents are present with valid official seals and signatures.`,
      duration: 1200,
    },
    {
      id: "policy",
      phase: "verify",
      name: "Credit Policy Rules",
      action: "Evaluating 5 SME credit policy rules",
      fields: rules.map((r) => [`${r.name} (${r.limit})`, r.value, r.pass ? "pass" : "fail"]),
      reasoning: `${passed} of ${rules.length} policy rules passed.${passed < rules.length ? " Exceptions are carried into the weighted score and flagged for the reviewer." : " No policy exceptions."}`,
      duration: 1400,
    },
    {
      id: "missing",
      phase: "verify",
      name: "Completeness Check",
      action: "Checking for missing or expired documentation",
      fields: [
        ["Missing items", "None"],
        ["Expired items", "None"],
      ],
      reasoning: "Documentation is complete. No additional information is required for the initial assessment.",
      duration: 800,
    },
    {
      id: "score",
      phase: "assess",
      name: "Weighted Risk Score",
      action: "Computing weighted score, terms & bilingual memo",
      fields: [
        ["Risk score", `${risk.score} / 100`],
        ["Confidence", `${risk.confidenceMin}–${risk.confidenceMax}`],
        ["Category", `${risk.riskCategory} risk`],
        ["Recommendation", risk.recommendation],
      ],
      reasoning: `Weights applied: years in business ${risk.factors.yearsInBusiness.weight * 100}%, profit margin ${risk.factors.profitMargin.weight * 100}%, debt ratio ${risk.factors.debtRatio.weight * 100}%, payment history ${risk.factors.paymentHistory.weight * 100}%, trade references ${risk.factors.tradeReferences.weight * 100}%. Final score ${risk.score}/100 (±${(risk.confidenceMax - risk.confidenceMin) / 2}).`,
      duration: 1800,
    },
  ];
}
