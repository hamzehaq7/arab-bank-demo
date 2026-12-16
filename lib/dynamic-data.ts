// Dynamic data generator for demo purposes - randomizes applicant data

const companyNames = [
  { name: "Jordan Tech Solutions LLC", sector: "Technology / IT Services" },
  { name: "Amman Digital Innovations", sector: "Technology / IT Services" },
  { name: "Petra Trading Co.", sector: "Trade" },
  { name: "Golden Falcon Construction", sector: "Construction" },
  { name: "Jordan Pharmaceuticals Ltd", sector: "Healthcare" },
  { name: "Desert Rose Hospitality", sector: "Services" },
  { name: "Al-Haramain Transport", sector: "Logistics" },
  { name: "Future Tech Solutions", sector: "Technology / IT Services" },
  { name: "Amman Valley Manufacturing", sector: "Manufacturing" },
  { name: "Royal Jordan Logistics", sector: "Logistics" },
];

const arabicNames = [
  { first: "Ahmad", last: "Al-Khouri" },
  { first: "Mohammad", last: "Al-Rashid" },
  { first: "Khalid", last: "Al-Ahmad" },
  { first: "Omar", last: "Al-Faisal" },
  { first: "Faisal", last: "Al-Zoubi" },
  { first: "Zaid", last: "Al-Mansour" },
  { first: "Hamza", last: "Al-Hamdan" },
  { first: "Yousef", last: "Al-Omari" },
  { first: "Ibrahim", last: "Al-Saadi" },
  { first: "Abdullah", last: "Al-Khateeb" },
];

const sectors = [
  "Technology / IT Services",
  "Manufacturing",
  "Trade",
  "Services",
  "Construction",
  "Healthcare",
  "Logistics",
  "Food & Beverage",
];

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateDynamicApplicant() {
  const company = randomChoice(companyNames);
  const name = randomChoice(arabicNames);
  const yearsInBusiness = randomInt(3, 15);
  const revenue = randomInt(500000, 3000000);
  const profitMargin = randomInt(8, 25) / 100;
  const netProfit = Math.round(revenue * profitMargin);
  const totalDebt = randomInt(50000, 400000);
  const debtRatio = totalDebt / revenue;
  const requestedCredit = randomInt(200000, 1000000);
  const existingCreditLines = randomInt(0, 200000);
  const tradeReferencesCount = randomInt(2, 5);
  const regions = ["Jordan", "UAE", "KSA", "Egypt", "Qatar"];
  const onTimePaymentRate = randomInt(85, 99) / 100;

  // Generate random registration number
  const regYear = randomInt(2020, 2024);
  const regNumber = `CR-${regYear}-${randomInt(1000000, 9999999)}`;

  // Generate random national ID
  const nationalId = `${randomInt(900000000, 999999999)}`;

  // Generate random tax number
  const taxNumber = `${randomInt(100, 999)}-${randomInt(100000, 999999)}`;

  // Generate application ID
  const applicationId = `AB-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

  // Generate timestamps (use current year, not future)
  const currentYear = new Date().getFullYear();
  const submittedAt = new Date(currentYear, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
  const processedAt = new Date(submittedAt.getTime() + Math.floor(Math.random() * 30 + 5) * 60 * 1000); // 5-35 minutes later

  return {
    applicationId,
    submittedAt,
    processedAt,
    name: `${name.first} ${name.last}`,
    company: company.name,
    sector: company.sector,
    yearsInBusiness,
    requestedCredit,
    currency: "JOD",
    purpose: "Working capital expansion",
    registrationNumber: regNumber,
    nationalId,
    taxNumber,

    financials: {
      annualRevenue: revenue,
      netProfit,
      profitMargin,
      totalDebt,
      debtRatio,
      existingCreditLines,
    },

    tradeReferences: {
      count: tradeReferencesCount,
      regions: regions.slice(0, tradeReferencesCount),
      onTimePaymentRate,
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
}

export function calculateRiskScore(applicant: ReturnType<typeof generateDynamicApplicant>) {
  // Weighted risk scoring model
  const weights = {
    yearsInBusiness: 0.2,
    profitMargin: 0.25,
    debtRatio: 0.25,
    paymentHistory: 0.2,
    tradeReferences: 0.1,
  };

  // Normalize each factor to 0-1 scale
  const yearsScore = Math.min(applicant.yearsInBusiness / 10, 1);
  const profitScore = Math.min(applicant.financials.profitMargin / 0.2, 1);
  const debtScore = Math.max(1 - (applicant.financials.debtRatio / 0.4), 0);
  const paymentScore = applicant.tradeReferences.onTimePaymentRate;
  const referencesScore = Math.min(applicant.tradeReferences.count / 5, 1);

  // Calculate weighted score
  const rawScore =
    yearsScore * weights.yearsInBusiness +
    profitScore * weights.profitMargin +
    debtScore * weights.debtRatio +
    paymentScore * weights.paymentHistory +
    referencesScore * weights.tradeReferences;

  // Convert to 0-100 scale
  const score = Math.round(rawScore * 100);

  // Calculate confidence interval (±5%)
  const confidenceInterval = 5;
  const confidenceMin = Math.max(0, score - confidenceInterval);
  const confidenceMax = Math.min(100, score + confidenceInterval);

  // Determine risk category
  let riskCategory: "Low" | "Medium" | "High";
  if (score >= 75) {
    riskCategory = "Low";
  } else if (score >= 50) {
    riskCategory = "Medium";
  } else {
    riskCategory = "High";
  }

  // Determine recommendation
  let recommendation: "APPROVE" | "REVIEW" | "DECLINE";
  if (score >= 70) {
    recommendation = "APPROVE";
  } else if (score >= 50) {
    recommendation = "REVIEW";
  } else {
    recommendation = "DECLINE";
  }

  // Calculate recommended credit terms
  const terms = {
    interestRate: score >= 80 ? "6.5%" : score >= 60 ? "8.0%" : "10.5%",
    tenure: score >= 80 ? "5 years" : score >= 60 ? "3 years" : "2 years",
    covenants: score >= 80 ? "None" : score >= 60 ? "Financial reporting quarterly" : "Monthly reporting + guarantor required",
  };

  return {
    score,
    confidenceMin,
    confidenceMax,
    riskCategory,
    recommendation,
    terms,
    factors: {
      yearsInBusiness: { value: applicant.yearsInBusiness, score: yearsScore, weight: weights.yearsInBusiness },
      profitMargin: { value: applicant.financials.profitMargin, score: profitScore, weight: weights.profitMargin },
      debtRatio: { value: applicant.financials.debtRatio, score: debtScore, weight: weights.debtRatio },
      paymentHistory: { value: applicant.tradeReferences.onTimePaymentRate, score: paymentScore, weight: weights.paymentHistory },
      tradeReferences: { value: applicant.tradeReferences.count, score: referencesScore, weight: weights.tradeReferences },
    },
  };
}

export type RiskAssessment = ReturnType<typeof calculateRiskScore>;
