import type { RiskAssessment, generateDynamicApplicant } from "@/lib/dynamic-data";

type Applicant = ReturnType<typeof generateDynamicApplicant>;

export interface Memo {
  title: string;
  meta: Array<[string, string]>;
  sections: Array<{ heading: string; summary?: string; items?: string[] }>;
}

const num = (n: number) => Math.round(n).toLocaleString("en-US");

const AR_COVENANTS: Record<string, string> = {
  None: "لا يوجد",
  "Financial reporting quarterly": "تقارير مالية ربع سنوية",
  "Monthly reporting + guarantor required": "تقارير شهرية مع اشتراط كفيل",
};

export function buildMemo(a: Applicant, r: RiskAssessment, lang: "en" | "ar"): Memo {
  const f = a.financials;
  const t = a.tradeReferences;
  const factors = r.factors;

  if (lang === "en") {
    const decision = r.recommendation === "APPROVE" ? "Approve" : r.recommendation === "REVIEW" ? "Refer for manual review" : "Decline";
    return {
      title: "Credit Risk Memorandum",
      meta: [
        ["Applicant", a.company],
        ["Requested", `JOD ${num(a.requestedCredit)}`],
        ["Date", new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })],
      ],
      sections: [
        {
          heading: "Executive Summary",
          summary: `${a.company} presents a ${r.riskCategory.toLowerCase()} risk profile with a weighted score of ${r.score}/100 (confidence ${r.confidenceMin}–${r.confidenceMax}). Recommendation: ${decision}.`,
        },
        {
          heading: "Key Findings",
          items: [
            `${a.yearsInBusiness} years in business`,
            `Annual revenue of JOD ${num(f.annualRevenue)}`,
            `Profit margin of ${(f.profitMargin * 100).toFixed(0)}%`,
            `Debt-to-revenue ratio of ${(f.debtRatio * 100).toFixed(1)}%`,
            `${(t.onTimePaymentRate * 100).toFixed(0)}% on-time payment history`,
          ],
        },
        {
          heading: "Weighted Risk Scoring",
          items: [
            `Years in business: ${factors.yearsInBusiness.score.toFixed(2)} (weight ${factors.yearsInBusiness.weight * 100}%)`,
            `Profit margin: ${factors.profitMargin.score.toFixed(2)} (weight ${factors.profitMargin.weight * 100}%)`,
            `Debt ratio: ${factors.debtRatio.score.toFixed(2)} (weight ${factors.debtRatio.weight * 100}%)`,
            `Payment history: ${factors.paymentHistory.score.toFixed(2)} (weight ${factors.paymentHistory.weight * 100}%)`,
            `Trade references: ${factors.tradeReferences.score.toFixed(2)} (weight ${factors.tradeReferences.weight * 100}%)`,
          ],
        },
        {
          heading: "Recommended Terms",
          items: [
            `Interest rate: ${r.terms.interestRate}`,
            `Tenure: ${r.terms.tenure}`,
            `Covenants: ${r.terms.covenants}`,
          ],
        },
      ],
    };
  }

  const category = r.riskCategory === "Low" ? "منخفض" : r.riskCategory === "Medium" ? "متوسط" : "مرتفع";
  const decision = r.recommendation === "APPROVE" ? "الموافقة" : r.recommendation === "REVIEW" ? "الإحالة للمراجعة" : "الرفض";
  return {
    title: "مذكرة مخاطر الائتمان",
    meta: [
      ["المتقدم", a.company],
      ["المبلغ المطلوب", `${num(a.requestedCredit)} دينار أردني`],
      ["التاريخ", new Date().toLocaleDateString("ar-JO-u-nu-latn", { day: "numeric", month: "long", year: "numeric" })],
    ],
    sections: [
      {
        heading: "ملخص تنفيذي",
        summary: `تظهر ${a.company} مستوى مخاطر ${category} مع درجة مخاطر موزونة ${r.score}/100 (الثقة ${r.confidenceMin}–${r.confidenceMax}). التوصية: ${decision}.`,
      },
      {
        heading: "النتائج الرئيسية",
        items: [
          `سنوات العمل: ${a.yearsInBusiness} سنوات`,
          `الإيرادات السنوية: ${num(f.annualRevenue)} دينار أردني`,
          `هامش الربح: ${(f.profitMargin * 100).toFixed(0)}%`,
          `نسبة الدين إلى الإيرادات: ${(f.debtRatio * 100).toFixed(1)}%`,
          `السداد في الوقت المحدد: ${(t.onTimePaymentRate * 100).toFixed(0)}%`,
        ],
      },
      {
        heading: "نظام تسجيل المخاطر الموزون",
        items: [
          `سنوات العمل: ${factors.yearsInBusiness.score.toFixed(2)} (الوزن ${factors.yearsInBusiness.weight * 100}%)`,
          `هامش الربح: ${factors.profitMargin.score.toFixed(2)} (الوزن ${factors.profitMargin.weight * 100}%)`,
          `نسبة الدين: ${factors.debtRatio.score.toFixed(2)} (الوزن ${factors.debtRatio.weight * 100}%)`,
          `تاريخ السداد: ${factors.paymentHistory.score.toFixed(2)} (الوزن ${factors.paymentHistory.weight * 100}%)`,
          `المراجع التجارية: ${factors.tradeReferences.score.toFixed(2)} (الوزن ${factors.tradeReferences.weight * 100}%)`,
        ],
      },
      {
        heading: "شروط الائتمان الموصى بها",
        items: [
          `سعر الفائدة: ${r.terms.interestRate}`,
          `المدة: ${r.terms.tenure.replace("years", "سنوات")}`,
          `الشروط: ${AR_COVENANTS[r.terms.covenants] ?? r.terms.covenants}`,
        ],
      },
    ],
  };
}

export function memoToText(memo: Memo) {
  const lines = [memo.title, "", ...memo.meta.map(([k, v]) => `${k}: ${v}`)];
  for (const s of memo.sections) {
    lines.push("", s.heading.toUpperCase());
    if (s.summary) lines.push(s.summary);
    if (s.items) lines.push(...s.items.map((i) => `- ${i}`));
  }
  return lines.join("\n");
}
