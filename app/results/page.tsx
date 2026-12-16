"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { type RiskAssessment } from "@/lib/dynamic-data";
import { CheckIcon, FileTextIcon, TrendingUpIcon, AlertTriangleIcon, XIcon } from "@/components/Icons";
import { formatTimestamp } from "@/lib/formatters";
import { formatCurrency, formatCurrencyNoDecimals } from "@/lib/formatters";
import FallingStickers from "@/components/FallingStickers";

export default function ResultsPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [applicant, setApplicant] = useState<any>(null);
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment | null>(null);
  const [submittedTimestamp, setSubmittedTimestamp] = useState<string>("");
  const [processedTimestamp, setProcessedTimestamp] = useState<string>("");

  useEffect(() => {
    const storedApplicant = localStorage.getItem('applicantData');
    const storedRisk = localStorage.getItem('riskAssessment');
    if (storedApplicant && storedRisk) {
      const applicantData = JSON.parse(storedApplicant);
      setApplicant(applicantData);
      setRiskAssessment(JSON.parse(storedRisk));
      setSubmittedTimestamp(formatTimestamp(new Date(applicantData.submittedAt)));
      setProcessedTimestamp(formatTimestamp(new Date(applicantData.processedAt)));
    }
  }, []);

  if (!applicant || !riskAssessment) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-ab-gray">Loading results...</div>
      </div>
    );
  }

  const getRiskColor = (category: string) => {
    switch (category) {
      case "Low": return "green";
      case "Medium": return "yellow";
      case "High": return "red";
      default: return "gray";
    }
  };

  const riskColor = getRiskColor(riskAssessment.riskCategory);

  const generateRiskMemo = (lang: "en" | "ar") => {
    if (lang === "en") {
      return `CREDIT RISK MEMORANDUM
======================
Applicant: ${applicant.company}
Requested Amount: ${formatCurrency(applicant.requestedCredit)}
Date: ${new Date().toLocaleDateString()}

EXECUTIVE SUMMARY
${applicant.company} demonstrates ${riskAssessment.riskCategory.toLowerCase()} risk profile with a risk score of ${riskAssessment.score}/100 (confidence: ${riskAssessment.confidenceMin}-${riskAssessment.confidenceMax}).
Recommendation: ${riskAssessment.recommendation}

KEY FINDINGS
- Years in business: ${applicant.yearsInBusiness} years
- Annual revenue: ${formatCurrency(applicant.financials.annualRevenue)}
- Profit margin: ${(applicant.financials.profitMargin * 100).toFixed(0)}%
- Debt ratio: ${(applicant.financials.debtRatio * 100).toFixed(1)}%
- Payment history: ${(applicant.tradeReferences.onTimePaymentRate * 100).toFixed(0)}% on-time

WEIGHTED RISK SCORING
- Years in Business: ${riskAssessment.factors.yearsInBusiness.score.toFixed(2)} (weight: ${riskAssessment.factors.yearsInBusiness.weight * 100}%)
- Profit Margin: ${riskAssessment.factors.profitMargin.score.toFixed(2)} (weight: ${riskAssessment.factors.profitMargin.weight * 100}%)
- Debt Ratio: ${riskAssessment.factors.debtRatio.score.toFixed(2)} (weight: ${riskAssessment.factors.debtRatio.weight * 100}%)
- Payment History: ${riskAssessment.factors.paymentHistory.score.toFixed(2)} (weight: ${riskAssessment.factors.paymentHistory.weight * 100}%)
- Trade References: ${riskAssessment.factors.tradeReferences.score.toFixed(2)} (weight: ${riskAssessment.factors.tradeReferences.weight * 100}%)

RECOMMENDED CREDIT TERMS
- Interest Rate: ${riskAssessment.terms.interestRate}
- Tenure: ${riskAssessment.terms.tenure}
- Covenants: ${riskAssessment.terms.covenants}

CONFIDENCE INTERVAL: ${riskAssessment.confidenceMin}-${riskAssessment.confidenceMax}%`;
    } else {
      return `مذكرة مخاطر الائتمان
=====================
المتقدم: ${applicant.company}
المبلغ المطلوب: ${applicant.requestedCredit.toLocaleString()} دينار أردني
التاريخ: ${new Date().toLocaleDateString('ar-JO')}

ملخص تنفيذي
تظهر ${applicant.company} مستوى مخاطر ${riskAssessment.riskCategory === 'Low' ? 'منخفض' : riskAssessment.riskCategory === 'Medium' ? 'متوسط' : 'مرتفع'} مع درجة مخاطر ${riskAssessment.score}/100 (الثقة: ${riskAssessment.confidenceMin}-${riskAssessment.confidenceMax}).
التوصية: ${riskAssessment.recommendation === 'APPROVE' ? 'الموافقة' : riskAssessment.recommendation === 'REVIEW' ? 'مراجعة' : 'الرفض'}

النتائج الرئيسية
- سنوات العمل: ${applicant.yearsInBusiness} سنوات
- الإيرادات السنوية: ${applicant.financials.annualRevenue.toLocaleString()} دينار أردني
- هامش الربح: ${(applicant.financials.profitMargin * 100).toFixed(0)}%
- نسبة الدين: ${(applicant.financials.debtRatio * 100).toFixed(1)}%
- تاريخ السداد: ${(applicant.tradeReferences.onTimePaymentRate * 100).toFixed(0)}% في الوقت

نظام تسجيل المخاطر الموزون
- سنوات العمل: ${riskAssessment.factors.yearsInBusiness.score.toFixed(2)} (الوزن: ${riskAssessment.factors.yearsInBusiness.weight * 100}%)
- هامش الربح: ${riskAssessment.factors.profitMargin.score.toFixed(2)} (الوزن: ${riskAssessment.factors.profitMargin.weight * 100}%)
- نسبة الدين: ${riskAssessment.factors.debtRatio.score.toFixed(2)} (الوزن: ${riskAssessment.factors.debtRatio.weight * 100}%)
- تاريخ السداد: ${riskAssessment.factors.paymentHistory.score.toFixed(2)} (الوزن: ${riskAssessment.factors.paymentHistory.weight * 100}%)
- المراجع التجارية: ${riskAssessment.factors.tradeReferences.score.toFixed(2)} (الوزن: ${riskAssessment.factors.tradeReferences.weight * 100}%)

شروط الائتمان الموصى بها
- سعر الفائدة: ${riskAssessment.terms.interestRate}
- المدة: ${riskAssessment.terms.tenure}
- الشروط: ${riskAssessment.terms.covenants}

فترة الثقة: ${riskAssessment.confidenceMin}-${riskAssessment.confidenceMax}%`;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-10 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-[#1a1a1a] mb-2">
                Application Results
              </h2>
              <p className="text-lg text-ab-gray mb-2">
                Credit analysis complete for {applicant.company}
              </p>
              <div className="flex gap-4 text-sm text-gray-500">
                <span>Application ID: {applicant.applicationId}</span>
                <span>•</span>
                <span>Submitted: {submittedTimestamp}</span>
                <span>•</span>
                <span>Processed: {processedTimestamp}</span>
              </div>
            </div>
            <button
              onClick={() => router.push("/")}
              className="px-5 py-2.5 bg-white border border-[#e5e7eb] rounded-xl text-sm font-medium text-[#1a1a1a] hover:bg-[#f9fafb] transition-all duration-200 shadow-sm relative z-10"
            >
              New Application
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div className={`bg-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-50 border-l-4 border-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-500 border-y border-r border-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-200 rounded-r-2xl p-8 mb-8 relative z-10`}>
          <div className="flex items-center gap-5">
            <div className="p-3 bg-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-100 rounded-xl">
              {riskAssessment.recommendation === "APPROVE" ? (
                <CheckIcon className={`w-8 h-8 text-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-600`} />
              ) : riskAssessment.recommendation === "REVIEW" ? (
                <AlertTriangleIcon className={`w-8 h-8 text-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-600`} />
              ) : (
                <XIcon className={`w-8 h-8 text-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-600`} />
              )}
            </div>
            <div>
              <h3 className={`text-2xl font-bold text-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-600`}>{riskAssessment.recommendation}</h3>
              <p className={`text-${riskColor === 'green' ? 'green' : riskColor === 'yellow' ? 'yellow' : 'red'}-500 mt-1`}>
                Risk Category: {riskAssessment.riskCategory} • Score: {riskAssessment.score}/100
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
          {/* Left Panel: Extracted Data */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6 flex items-center gap-2">
              <FileTextIcon className="w-5 h-5 text-[#0052ff]" />
              Extracted Data
            </h3>
            <div className="space-y-5">
              <div>
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-1">Applicant</p>
                <p className="font-medium text-[#1a1a1a]">{applicant.name}</p>
              </div>
              <div>
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-1">Company</p>
                <p className="font-medium text-[#1a1a1a]">{applicant.company}</p>
              </div>
              <div>
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-1">Sector</p>
                <p className="font-medium text-[#1a1a1a]">{applicant.sector}</p>
              </div>
              <div>
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-1">Requested Amount</p>
                <p className="font-medium text-[#1a1a1a]">
                  {formatCurrencyNoDecimals(applicant.requestedCredit)}
                </p>
              </div>
              <div className="border-t border-[#e5e7eb] pt-5">
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-3">Financials</p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ab-gray">Revenue</span>
                    <span className="font-medium text-[#1a1a1a]">
                      {formatCurrencyNoDecimals(applicant.financials.annualRevenue)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ab-gray">Profit Margin</span>
                    <span className="font-medium text-[#1a1a1a]">
                      {(applicant.financials.profitMargin * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ab-gray">Debt Ratio</span>
                    <span className="font-medium text-[#1a1a1a]">
                      {(applicant.financials.debtRatio * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel: Risk Scoring */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6 flex items-center gap-2">
              <TrendingUpIcon className="w-5 h-5 text-[#0052ff]" />
              Weighted Risk Scoring
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-[#f9fafb] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#1a1a1a]">Years in Business</span>
                  <span className="text-xs text-ab-gray bg-white px-2 py-1 rounded border border-[#e5e7eb]">{(riskAssessment.factors.yearsInBusiness.weight * 100)}%</span>
                </div>
                <div className="w-full bg-[#e5e7eb] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full" style={{ width: `${riskAssessment.factors.yearsInBusiness.score * 100}%` }} />
                </div>
                <div className="text-xs text-ab-gray mt-2">Score: {riskAssessment.factors.yearsInBusiness.score.toFixed(2)} <span className="text-[#d1d5db] mx-1">•</span> Value: {applicant.yearsInBusiness}</div>
              </div>
              <div className="p-4 bg-[#f9fafb] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#1a1a1a]">Profit Margin</span>
                  <span className="text-xs text-ab-gray bg-white px-2 py-1 rounded border border-[#e5e7eb]">{(riskAssessment.factors.profitMargin.weight * 100)}%</span>
                </div>
                <div className="w-full bg-[#e5e7eb] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full" style={{ width: `${riskAssessment.factors.profitMargin.score * 100}%` }} />
                </div>
                <div className="text-xs text-ab-gray mt-2">Score: {riskAssessment.factors.profitMargin.score.toFixed(2)} <span className="text-[#d1d5db] mx-1">•</span> Value: {(applicant.financials.profitMargin * 100).toFixed(0)}%</div>
              </div>
              <div className="p-4 bg-[#f9fafb] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#1a1a1a]">Debt Ratio</span>
                  <span className="text-xs text-ab-gray bg-white px-2 py-1 rounded border border-[#e5e7eb]">{(riskAssessment.factors.debtRatio.weight * 100)}%</span>
                </div>
                <div className="w-full bg-[#e5e7eb] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full" style={{ width: `${riskAssessment.factors.debtRatio.score * 100}%` }} />
                </div>
                <div className="text-xs text-ab-gray mt-2">Score: {riskAssessment.factors.debtRatio.score.toFixed(2)} <span className="text-[#d1d5db] mx-1">•</span> Value: {(applicant.financials.debtRatio * 100).toFixed(1)}%</div>
              </div>
              <div className="p-4 bg-[#f9fafb] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#1a1a1a]">Payment History</span>
                  <span className="text-xs text-ab-gray bg-white px-2 py-1 rounded border border-[#e5e7eb]">{(riskAssessment.factors.paymentHistory.weight * 100)}%</span>
                </div>
                <div className="w-full bg-[#e5e7eb] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full" style={{ width: `${riskAssessment.factors.paymentHistory.score * 100}%` }} />
                </div>
                <div className="text-xs text-ab-gray mt-2">Score: {riskAssessment.factors.paymentHistory.score.toFixed(2)} <span className="text-[#d1d5db] mx-1">•</span> Value: {(applicant.tradeReferences.onTimePaymentRate * 100).toFixed(0)}%</div>
              </div>
              <div className="p-4 bg-[#f9fafb] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-[#1a1a1a]">Trade References</span>
                  <span className="text-xs text-ab-gray bg-white px-2 py-1 rounded border border-[#e5e7eb]">{(riskAssessment.factors.tradeReferences.weight * 100)}%</span>
                </div>
                <div className="w-full bg-[#e5e7eb] rounded-full h-2">
                  <div className="bg-gradient-to-r from-[#0052ff] to-[#003dc4] h-2 rounded-full" style={{ width: `${riskAssessment.factors.tradeReferences.score * 100}%` }} />
                </div>
                <div className="text-xs text-ab-gray mt-2">Score: {riskAssessment.factors.tradeReferences.score.toFixed(2)} <span className="text-[#d1d5db] mx-1">•</span> Value: {applicant.tradeReferences.count}</div>
              </div>
            </div>
          </div>

          {/* Right Panel: Credit Terms */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-6">
              Recommended Credit Terms
            </h3>
            <div className="space-y-4">
              <div className="p-5 bg-[#f9fafb] rounded-xl">
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-2">Interest Rate</p>
                <p className="text-2xl font-bold text-[#0052ff]">{riskAssessment.terms.interestRate}</p>
              </div>
              <div className="p-5 bg-[#f9fafb] rounded-xl">
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-2">Tenure</p>
                <p className="text-xl font-bold text-[#1a1a1a]">{riskAssessment.terms.tenure}</p>
              </div>
              <div className="p-5 bg-[#f9fafb] rounded-xl">
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-2">Covenants</p>
                <p className="text-sm text-[#1a1a1a]">{riskAssessment.terms.covenants}</p>
              </div>
              <div className="p-5 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-xs text-ab-gray uppercase tracking-wide mb-2">Confidence Interval</p>
                <p className="text-lg font-bold text-blue-600">{riskAssessment.confidenceMin}% - {riskAssessment.confidenceMax}%</p>
                <p className="text-xs text-blue-500 mt-1">Risk Score: {riskAssessment.score}/100</p>
              </div>
            </div>
          </div>

          {/* Far Right Panel: Risk Memo */}
          <div className="bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg relative z-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-[#1a1a1a]">
                Risk Memo
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage("en")}
                  className={`px-4 py-2 text-xs rounded-lg transition-all ${
                    language === "en"
                      ? "bg-[#0052ff] text-white"
                      : "bg-[#f9fafb] text-ab-gray hover:text-[#1a1a1a] border border-[#e5e7eb]"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage("ar")}
                  className={`px-4 py-2 text-xs rounded-lg transition-all ${
                    language === "ar"
                      ? "bg-[#0052ff] text-white"
                      : "bg-[#f9fafb] text-ab-gray hover:text-[#1a1a1a] border border-[#e5e7eb]"
                  }`}
                >
                  AR
                </button>
              </div>
            </div>
            <div
              className={`bg-[#f9fafb] p-5 rounded-xl text-xs whitespace-pre-wrap border border-[#e5e7eb] ${
                language === "ar" ? "text-right" : "text-left"
              }`}
              dir={language === "ar" ? "rtl" : "ltr"}
              style={{ maxHeight: "400px", overflowY: "auto" }}
            >
              {generateRiskMemo(language)}
            </div>
          </div>
        </div>

        {/* Historical Trends Section - Hidden */}
        {/* <div className="mt-8 bg-white border border-[#e5e7eb] rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-[#1a1a1a] mb-6">Historical Trends</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-4">Credit Score Projection (12 Months)</h4>
              <div className="bg-[#f9fafb] rounded-xl p-4 border border-[#e5e7eb]">
                <div className="flex items-end justify-between h-40 gap-2">
                  {[riskAssessment.score, ...Array.from({ length: 11 }, (_, i) => Math.min(95, riskAssessment.score + (i + 1) * Math.floor(Math.random() * 2) + 1))].map((score, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t transition-all duration-300 relative group"
                        style={{
                          height: `${score}%`,
                          background: score >= 80 ? 'linear-gradient(to top, #22c55e, #16a34a)' :
                                 score >= 70 ? 'linear-gradient(to top, #eab308, #ca8a04)' :
                                 'linear-gradient(to top, #ef4444, #dc2626)'
                        }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {score}
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-500">{i === 0 ? 'Now' : `M${i}`}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-xs text-gray-500">
                  <span>Current: {riskAssessment.score}</span>
                  <span>Projected: {Math.min(95, riskAssessment.score + 11)}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-600 mb-4">Application History & Comparables</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#1a1a1a]">{applicant.company}</p>
                      <p className="text-xs text-gray-500">{applicant.sector} • Current Application</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#1a1a1a]">{riskAssessment.score}/100</p>
                      <p className={`text-xs px-2 py-1 rounded-full ${
                        riskAssessment.recommendation === "APPROVED" ? "bg-green-100 text-green-700" :
                        riskAssessment.recommendation === "REVIEW" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {riskAssessment.recommendation}
                      </p>
                    </div>
                  </div>
                </div>

                {[
                  { date: "Jan 2024", amount: "JOD 300,000", score: 75, change: "+7 from previous", status: "APPROVED", type: "Past Application" },
                  { date: "Jun 2023", amount: "JOD 200,000", score: 68, change: "+5 from previous", status: "APPROVED", type: "Past Application" },
                ].map((app, i) => (
                  <div key={i} className="bg-[#f9fafb] rounded-xl p-4 border border-[#e5e7eb] flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-gray-500 text-sm">{app.date}</div>
                      <div>
                        <p className="text-sm font-medium text-[#1a1a1a]">{app.amount}</p>
                        <p className="text-xs text-gray-500">{app.change} • {app.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#1a1a1a]">{app.score}/100</p>
                      <p className="text-xs text-green-600">{app.status}</p>
                    </div>
                  </div>
                ))}

                {[
                  { name: "Amman Digital Solutions", sector: "Technology", score: 82, status: "APPROVED", type: "Similar Company" },
                  { name: "Petra Innovations", sector: "Technology", score: 78, status: "APPROVED", type: "Similar Company" },
                  { name: "Zarqa Tech Services", sector: "IT Services", score: 71, status: "REVIEW", type: "Similar Company" },
                ].map((merchant, i) => (
                  <div key={i} className="bg-[#f9fafb] rounded-xl p-4 border border-[#e5e7eb] flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#1a1a1a]">{merchant.name}</p>
                      <p className="text-xs text-gray-500">{merchant.sector} • {merchant.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#1a1a1a]">{merchant.score}/100</p>
                      <p className={`text-xs ${merchant.status === "APPROVED" ? "text-green-600" : "text-yellow-600"}`}>
                        {merchant.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 relative z-10">
          <button className="flex-1 bg-[#0052ff] hover:bg-[#003dc4] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
            Export Report
          </button>
          <button className="flex-1 bg-white border border-[#e5e7eb] text-[#1a1a1a] font-semibold py-4 px-6 rounded-xl hover:bg-[#f9fafb] transition-all duration-200 shadow-sm">
            Schedule Review Meeting
          </button>
        </div>

        {/* Falling Stickers */}
        <FallingStickers />
      </div>
    </div>
  );
}
