// Synthetic data for demo purposes only - no real customer information

export const syntheticApplicant = {
  name: "Ahmad Al-Khouri",
  company: "Jordan Tech Solutions LLC",
  sector: "Technology / IT Services",
  yearsInBusiness: 7,
  requestedCredit: 500000,
  currency: "JOD",
  purpose: "Working capital expansion",

  financials: {
    annualRevenue: 1200000,
    netProfit: 180000,
    profitMargin: 0.15,
    totalDebt: 200000,
    debtRatio: 0.167,
    existingCreditLines: 100000,
  },

  tradeReferences: {
    count: 3,
    regions: ["Jordan", "UAE", "KSA"],
    onTimePaymentRate: 0.95,
  },

  documents: [
    {
      id: "commercial-registration",
      name: "Commercial Registration",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "financial-statements",
      name: "Financial Statements 2023-2024",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "tax-return",
      name: "Income Tax Return 2024",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "bank-statement",
      name: "Bank Statement (6 months)",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "trade-invoice",
      name: "Trade Invoices Q4 2024",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "business-plan",
      name: "Business Plan",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "trade-reference",
      name: "Trade Reference Letter",
      type: "PDF",
      status: "Valid",
    },
    {
      id: "id-document",
      name: "ID Document",
      type: "Image",
      status: "Valid",
    },
  ],
};

export const creditPolicyRules = [
  {
    id: "rule_1",
    name: "Minimum Years in Business",
    condition: "years_in_business >= 3",
    threshold: 3,
    value: 7,
    status: "PASS" as const,
  },
  {
    id: "rule_2",
    name: "Debt-to-Revenue Ratio",
    condition: "debt_ratio <= 30%",
    threshold: 0.30,
    value: 0.167,
    status: "PASS" as const,
  },
  {
    id: "rule_3",
    name: "Profit Margin",
    condition: "profit_margin >= 10%",
    threshold: 0.10,
    value: 0.15,
    status: "PASS" as const,
  },
  {
    id: "rule_4",
    name: "Trade Reference Count",
    condition: "trade_references >= 2",
    threshold: 2,
    value: 3,
    status: "PASS" as const,
  },
  {
    id: "rule_5",
    name: "Payment History",
    condition: "on_time_payment_rate >= 90%",
    threshold: 0.90,
    value: 0.95,
    status: "PASS" as const,
  },
];

export const riskMemoEnglish = `CREDIT RISK MEMORANDUM
======================
Applicant: Jordan Tech Solutions LLC
Requested Amount: JOD 500,000
Date: December 15, 2026

EXECUTIVE SUMMARY
The applicant demonstrates strong financial health with a 15% profit margin
and 7 years of operational history. All credit policy rules have been satisfied.
Recommendation: APPROVE with standard terms.

KEY FINDINGS
- Strong revenue growth trajectory (+12% YoY)
- Conservative debt levels (16.7% debt-to-revenue)
- Excellent payment history with trade partners
- Document verification: COMPLETE

RISK FACTORS
- Concentration in Jordan market (regional exposure)
- Seasonal revenue patterns in Q4

CONFIDENCE SCORE: 87%`;

export const riskMemoArabic = `مذكرة مخاطر الائتمان
=====================
المتقدم: حلول تقنية الأردن ذ.م.م
المبلغ المطلوب: 500,000 دينار أردني
التاريخ: 15 ديسمبر 2026

ملخص تنفيذي
يظهر المتقدم صحة مالية قوية مع هامش ربح 15% و 7 سنوات من التشغيل.
تم استيفاء جميع قواعد سياسة الائتمان.
التوصية: الموافقة بشروط قياسية.

النتائج الرئيسية
- مسار نمو إيرادات قوي (+12% سنوياً)
- مستويات ديون محافظة (16.7% نسبة الدين إلى الإيرادات)
- تاريخ سداد ممتاز مع الشركاء التجاريين
- التحقق من المستندات: مكتمل

عوامل الخطر
- التركيز في السوق الأردني (التعرض الإقليمي)
- أنماط إيرادات موسمية في الربع الرابع

درجة الثقة: 87%`;

export type PolicyRule = typeof creditPolicyRules[0];
