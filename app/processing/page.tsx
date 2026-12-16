"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { calculateRiskScore, type RiskAssessment } from "@/lib/dynamic-data";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon, BotIcon, FileTextIcon, ClockIcon } from "@/components/Icons";
import FallingStickers from "@/components/FallingStickers";

export interface PipelineStep {
  id: string;
  name: string;
  status: "pending" | "in_progress" | "completed";
  icon: string;
  details?: string;
  extractedData?: string;
  reasoning?: string;
  timestamp?: string;
}

export default function ProcessingPage() {
  const router = useRouter();
  const [steps, setSteps] = useState<PipelineStep[]>([]);
  const [progress, setProgress] = useState(0);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const [applicant, setApplicant] = useState<any>(null);
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "logs">("logs");
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // Load applicant data from localStorage
    const storedData = localStorage.getItem('applicantData');
    if (storedData) {
      const applicantData = JSON.parse(storedData);
      setApplicant(applicantData);

      // Calculate risk assessment
      const risk = calculateRiskScore(applicantData);
      setRiskAssessment(risk);

      // Generate dynamic pipeline steps with AI reasoning
      const dynamicSteps: PipelineStep[] = [
        {
          id: "1",
          name: "Processing Commercial Registration",
          status: "pending",
          icon: "📄",
          details: "Extracting company name, registration number, capital",
          extractedData: `${applicantData.company} | ${applicantData.registrationNumber} | JOD 50,000`,
          reasoning: `Company ${applicantData.company} is properly registered with valid capital. Sector: ${applicantData.sector} is eligible for credit products.`,
        },
        {
          id: "2",
          name: "Processing National ID",
          status: "pending",
          icon: "📄",
          details: "Extracting applicant name, national ID, date of birth",
          extractedData: `${applicantData.name} | ${applicantData.nationalId} | 14/05/1985`,
          reasoning: `Applicant ${applicantData.name} identity verified. No sanctions watchlist matches detected.`,
        },
        {
          id: "3",
          name: "Processing Financial Statements",
          status: "pending",
          icon: "📄",
          details: "Extracting revenue, profit margin, debt ratio",
          extractedData: `Revenue: JOD ${(applicantData.financials.annualRevenue / 1000000).toFixed(1)}M | Profit: ${(applicantData.financials.profitMargin * 100).toFixed(0)}% | Debt Ratio: ${(applicantData.financials.debtRatio * 100).toFixed(1)}%`,
          reasoning: `Revenue JOD ${applicantData.financials.annualRevenue.toLocaleString()} shows ${applicantData.yearsInBusiness} years of operations. Profit margin ${(applicantData.financials.profitMargin * 100).toFixed(0)}% ${applicantData.financials.profitMargin >= 0.1 ? 'meets' : 'below'} industry benchmark of 10%.`,
        },
        {
          id: "4",
          name: "Processing Bank Statement",
          status: "pending",
          icon: "📄",
          details: "Analyzing cash flow, average balance, transaction history",
          extractedData: `Avg Balance: JOD ${Math.round(applicantData.financials.annualRevenue * 0.08).toLocaleString()} | Positive cash flow`,
          reasoning: `Cash flow analysis indicates healthy operating activities. Average balance consistent with revenue levels. No negative balance events in 6-month period.`,
        },
        {
          id: "5",
          name: "Processing Tax Return",
          status: "pending",
          icon: "📄",
          details: "Verifying tax compliance, taxable income",
          extractedData: `Taxable Income: JOD ${applicantData.financials.netProfit.toLocaleString()} | Tax Due: JOD ${Math.round(applicantData.financials.netProfit * 0.14).toLocaleString()}`,
          reasoning: `Tax compliance verified. No outstanding tax liabilities. Tax return consistent with financial statements.`,
        },
        {
          id: "6",
          name: "Processing Trade Invoice",
          status: "pending",
          icon: "📄",
          details: "Extracting client relationships, payment terms",
          extractedData: `Client: Al-Faisal Trading | Payment: Net 30`,
          reasoning: `Active client relationships detected across ${applicantData.tradeReferences.regions.join(', ')}. Payment terms Net 30 are standard for industry.`,
        },
        {
          id: "7",
          name: "Processing Business Plan",
          status: "pending",
          icon: "📄",
          details: "Analyzing financial projections, growth strategy",
          extractedData: `Projected Growth: +25% YoY | 3-year revenue target: JOD ${(applicantData.financials.annualRevenue * 1.5).toLocaleString()}`,
          reasoning: `Business plan shows realistic growth projections aligned with sector trends. ${applicantData.yearsInBusiness} years operational history supports growth assumptions.`,
        },
        {
          id: "8",
          name: "Processing Trade Reference",
          status: "pending",
          icon: "📄",
          details: "Verifying payment history, business relationship",
          extractedData: `On-time Payment: ${(applicantData.tradeReferences.onTimePaymentRate * 100).toFixed(0)}% | Relationship: 3 years`,
          reasoning: `Payment history ${(applicantData.tradeReferences.onTimePaymentRate * 100).toFixed(0)}% on-time rate ${applicantData.tradeReferences.onTimePaymentRate >= 0.9 ? 'exceeds' : 'meets'} minimum threshold of 90%. ${applicantData.tradeReferences.count} trade references provide strong credit history.`,
        },
        {
          id: "9",
          name: "Validating document integrity",
          status: "pending",
          icon: "✅",
          details: "Checking file formats, signatures, stamps",
          extractedData: "All documents verified: Valid signatures, official stamps present",
          reasoning: `Document verification complete. All ${applicantData.documents.length} required documents present with valid official seals and signatures. No tampering detected.`,
        },
        {
          id: "10",
          name: "Cross-checking against credit policy",
          status: "pending",
          icon: "📊",
          details: "Evaluating against 5 credit policy rules",
          extractedData: `Years in Business: ${applicantData.yearsInBusiness} (≥3) ✓ | Debt Ratio: ${(applicantData.financials.debtRatio * 100).toFixed(1)}% (≤30%) ✓`,
          reasoning: `Credit policy evaluation: Years in business (${applicantData.yearsInBusiness} ≥ 3) ${applicantData.yearsInBusiness >= 3 ? 'PASS' : 'FAIL'}. Debt ratio (${(applicantData.financials.debtRatio * 100).toFixed(1)}% ≤ 30%) ${applicantData.financials.debtRatio <= 0.3 ? 'PASS' : 'FAIL'}. Applying weighted scoring model...`,
        },
        {
          id: "11",
          name: "Flagging missing items",
          status: "pending",
          icon: "🚩",
          details: "Checking for incomplete documentation",
          extractedData: "No missing items detected. All required documents present.",
          reasoning: `Documentation completeness check passed. No additional information required for initial assessment.`,
        },
        {
          id: "12",
          name: "Generating Risk Assessment",
          status: "pending",
          icon: "📝",
          details: `Computing weighted risk score with confidence interval`,
          extractedData: `Risk Score: ${risk.score} (${risk.confidenceMin}-${risk.confidenceMax}) | Category: ${risk.riskCategory} | Recommendation: ${risk.recommendation}`,
          reasoning: `Weighted risk scoring applied: Years in Business (${risk.factors.yearsInBusiness.weight * 100}%), Profit Margin (${risk.factors.profitMargin.weight * 100}%), Debt Ratio (${risk.factors.debtRatio.weight * 100}%), Payment History (${risk.factors.paymentHistory.weight * 100}%), Trade References (${risk.factors.tradeReferences.weight * 100}%). Final score: ${risk.score}/100 with ±${(risk.confidenceMax - risk.confidenceMin) / 2}% confidence interval.`,
        },
      ];

      setSteps(dynamicSteps);

      // Simulate pipeline execution
      let currentStep = 0;
      const interval = setInterval(() => {
        if (currentStep < dynamicSteps.length) {
          const step = dynamicSteps[currentStep];
          const timestamp = new Date().toLocaleTimeString();
          
          // Add to logs
          setLogs(prev => [
            ...prev,
            `[${timestamp}] ${step.name}`
          ]);
          if (step.details) {
            setLogs(prev => [
              ...prev,
              `[${timestamp}]   ${step.details}`
            ]);
          }
          if (step.extractedData) {
            setLogs(prev => [
              ...prev,
              `[${timestamp}]   Extracted: ${step.extractedData}`
            ]);
          }

          setSteps((prev) =>
            prev.map((s, i) =>
              i === currentStep
                ? { ...s, status: "completed", timestamp }
                : i === currentStep + 1
                ? { ...s, status: "in_progress" }
                : s
            )
          );
          setProgress(((currentStep + 1) / dynamicSteps.length) * 100);
          setExpandedStep(currentStep);
          currentStep++;
        } else {
          clearInterval(interval);
          // Store risk assessment for results page
          localStorage.setItem('riskAssessment', JSON.stringify(risk));
          setTimeout(() => {
            router.push("/results");
          }, 1500);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [router]);

  if (!applicant || !riskAssessment) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-ab-gray">Loading application data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative z-10">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-4xl font-bold text-[#1a1a1a] mb-3">
            Processing Application
          </h2>
          <p className="text-lg text-ab-gray">
            Analyzing {applicant.company}'s credit application
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-8 relative z-10">
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-1 inline-flex shadow-sm relative z-10">
            <button
              onClick={() => setViewMode("cards")}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === "cards"
                  ? "bg-[#0052ff] text-white"
                  : "text-ab-gray hover:text-[#1a1a1a]"
              }`}
            >
              Cards
            </button>
            <button
              onClick={() => setViewMode("logs")}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                viewMode === "logs"
                  ? "bg-[#0052ff] text-white"
                  : "text-ab-gray hover:text-[#1a1a1a]"
              }`}
            >
              Logs
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-8 shadow-lg relative z-10">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-ab-gray mb-3">
              <span className="font-medium">Progress</span>
              <span className="font-mono">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-[#e5e7eb] rounded-full h-2">
              <div
                className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {viewMode === "cards" ? (
            /* Pipeline Steps - Card View */
            <div className="space-y-3">
              {steps.map((step, index) => (
                <div key={step.id}>
                  <div
                    onClick={() => step.status === "completed" && setExpandedStep(expandedStep === index ? null : index)}
                    className={`flex items-center gap-4 p-5 rounded-r-xl transition-all cursor-pointer ${
                      step.status === "completed"
                        ? "bg-green-50 border-l-4 border-green-500 border-y border-r border-green-200 hover:bg-green-100"
                        : step.status === "in_progress"
                        ? "bg-blue-50 border-l-4 border-blue-500 border-y border-r border-blue-200"
                        : "bg-[#f9fafb] border-l-4 border-gray-300 border-y border-r border-[#e5e7eb]"
                    }`}
                  >
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <FileTextIcon className={`w-5 h-5 ${
                        step.status === "completed" ? "text-green-600" :
                        step.status === "in_progress" ? "text-blue-600" : "text-ab-gray"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <p
                        className={`font-medium ${
                          step.status === "completed"
                            ? "text-green-600"
                            : step.status === "in_progress"
                            ? "text-blue-600"
                            : "text-ab-gray"
                        }`}
                      >
                        {step.name}
                      </p>
                      {step.status === "in_progress" && step.details && (
                        <p className="text-xs text-blue-400 mt-1">{step.details}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {step.status === "completed" && (
                        <>
                          <CheckIcon className="text-green-400" />
                          {expandedStep === index ? (
                            <ChevronUpIcon className="text-green-400" />
                          ) : (
                            <ChevronDownIcon className="text-green-400" />
                          )}
                        </>
                      )}
                      {step.status === "in_progress" && (
                        <ClockIcon className="text-blue-400 animate-spin" />
                      )}
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {step.status === "completed" && expandedStep === index && (
                    <div className="mt-3 bg-green-500/10 border border-green-500/30 rounded-xl p-5 space-y-3">
                      {step.details && (
                        <div>
                          <span className="text-xs text-ab-gray uppercase tracking-wide">Action</span>
                          <p className="text-sm text-green-400 mt-1">{step.details}</p>
                        </div>
                      )}
                      {step.extractedData && (
                        <div>
                          <span className="text-xs text-ab-gray uppercase tracking-wide">Extracted Data</span>
                          <p className="text-sm font-mono text-green-400 bg-[#1a1a24] p-3 rounded-lg border border-green-500/20 mt-1">
                            {step.extractedData}
                          </p>
                        </div>
                      )}
                      {step.reasoning && (
                        <div>
                          <span className="text-xs text-ab-gray uppercase tracking-wide flex items-center gap-2">
                            <BotIcon className="w-4 h-4" />
                            AI Reasoning
                          </span>
                          <p className="text-sm text-green-400 bg-blue-500/10 p-3 rounded-lg border border-blue-500/20 mt-1">
                            {step.reasoning}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* Logs View */
            <div className="bg-[#f9fafb] rounded-xl p-6 font-mono text-sm border border-[#e5e7eb]">
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div key={index} className="text-ab-gray">
                    {log}
                  </div>
                ))}
                {logs.length === 0 && (
                  <div className="text-ab-gray animate-pulse">
                    Waiting for logs...
                  </div>
                )}
              </div>
            </div>
          )}

          {/* AI Agent Visual - Hidden */}
          {/* <div className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-blue-50 rounded-full border border-blue-200">
              <BotIcon className="text-blue-600" />
              <span className="text-sm font-medium text-blue-600">
                Agentic AI Pipeline Active
              </span>
            </div>
          </div> */}
        </div>

        {/* Falling Stickers */}
        <FallingStickers />
      </div>
    </div>
  );
}
