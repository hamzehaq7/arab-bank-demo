import { ApplicantData } from "@/lib/types";

interface FinancialStatementProps {
  data?: ApplicantData;
}

export default function FinancialStatement({ data }: FinancialStatementProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
    registrationNumber: "CR-2024-0047215",
    financials: {
      annualRevenue: 1200000,
      netProfit: 180000,
      profitMargin: 0.15,
      totalDebt: 200000,
    },
  };
  return (
    <div className="max-w-4xl mx-auto border-2 border-[#e5e7eb] p-8 bg-white">
      {/* Header with Company Logo */}
      <div className="text-center mb-6">
        {/* Company Logo */}
        <div className="w-20 h-20 mx-auto mb-3 border-2 border-ab-primary rounded-lg flex items-center justify-center bg-blue-50">
          <div className="text-center">
            <div className="text-lg font-bold text-[#0052ff]">JTS</div>
            <div className="text-[10px] text-[#003dc4]">Jordan Tech</div>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">
          FINANCIAL STATEMENTS
        </h1>
        <div className="text-lg text-[#003dc4]">القوائم المالية</div>
        <div className="text-sm text-ab-gray mt-2">
          For the Year Ended December 31, 2024
        </div>
        <div className="text-sm text-ab-gray">للسنة المنتهية في 31 ديسمبر 2024</div>
      </div>

      {/* Company Info */}
      <div className="bg-[#f9fafb] p-4 rounded-lg mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-ab-gray">Company Name:</span>
            <div className="font-semibold text-[#1a1a1a]">
              {applicant.company}
            </div>
          </div>
          <div>
            <span className="text-sm text-ab-gray">Commercial Reg No:</span>
            <div className="font-semibold text-[#1a1a1a]">{applicant.registrationNumber}</div>
          </div>
          <div>
            <span className="text-sm text-ab-gray">Prepared By:</span>
            <div className="font-semibold text-[#1a1a1a]">
              Jordan Accounting Services
            </div>
          </div>
          <div>
            <span className="text-sm text-ab-gray">Date:</span>
            <div className="font-semibold text-[#1a1a1a]">March 15, 2025</div>
          </div>
        </div>
      </div>

      {/* Income Statement */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4 border-b-2 border-ab-primary pb-2">
          STATEMENT OF COMPREHENSIVE INCOME
        </h2>
        <div className="text-sm text-ab-gray mb-2">
          قائمة الدخل الشامل
        </div>
        <table className="w-full">
          <tbody>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-[#1a1a1a]">Revenue / الإيرادات</td>
              <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                JOD 1,200,000
              </td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-[#1a1a1a] pl-6">
                Cost of Services / تكلفة الخدمات
              </td>
              <td className="p-2 text-right text-[#1a1a1a]">(JOD 720,000)</td>
            </tr>
            <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
              <td className="p-2 font-semibold text-[#1a1a1a]">
                Gross Profit / الربح الإجمالي
              </td>
              <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                JOD 480,000
              </td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-[#1a1a1a] pl-6">
                Operating Expenses / المصاريف التشغيلية
              </td>
              <td className="p-2 text-right text-[#1a1a1a]">(JOD 250,000)</td>
            </tr>
            <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
              <td className="p-2 font-semibold text-[#1a1a1a]">
                Operating Profit / الربح التشغيلي
              </td>
              <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                JOD 230,000
              </td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-[#1a1a1a] pl-6">
                Financial Expenses / المصاريف المالية
              </td>
              <td className="p-2 text-right text-[#1a1a1a]">(JOD 50,000)</td>
            </tr>
            <tr className="border-b-2 border-ab-primary bg-blue-50">
              <td className="p-2 font-bold text-[#1a1a1a]">
                Net Profit / صافي الربح
              </td>
              <td className="p-2 text-right font-bold text-[#0052ff]">
                JOD 180,000
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Balance Sheet */}
      <div className="mb-8">
        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4 border-b-2 border-ab-primary pb-2">
          STATEMENT OF FINANCIAL POSITION
        </h2>
        <div className="text-sm text-ab-gray mb-2">قائمة المركز المالي</div>
        <div className="grid grid-cols-2 gap-6">
          {/* Assets */}
          <div>
            <h3 className="font-semibold text-[#1a1a1a] mb-3">Assets / الأصول</h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a]">Current Assets</td>
                  <td className="p-2 text-right text-[#1a1a1a]"></td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Cash & Equivalents</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 150,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Accounts Receivable</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 200,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Inventory</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 50,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
                  <td className="p-2 font-semibold text-[#1a1a1a]">
                    Total Current Assets
                  </td>
                  <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                    JOD 400,000
                  </td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a]">Non-Current Assets</td>
                  <td className="p-2 text-right text-[#1a1a1a]"></td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Equipment</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 300,000</td>
                </tr>
                <tr className="border-b-2 border-ab-primary bg-blue-50">
                  <td className="p-2 font-bold text-[#1a1a1a]">Total Assets</td>
                  <td className="p-2 text-right font-bold text-[#0052ff]">
                    JOD 700,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Liabilities & Equity */}
          <div>
            <h3 className="font-semibold text-[#1a1a1a] mb-3">
              Liabilities & Equity / الالتزامات وحقوق الملكية
            </h3>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a]">Current Liabilities</td>
                  <td className="p-2 text-right text-[#1a1a1a]"></td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Accounts Payable</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 80,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Short-term Loans</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 120,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
                  <td className="p-2 font-semibold text-[#1a1a1a]">
                    Total Current Liabilities
                  </td>
                  <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                    JOD 200,000
                  </td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a]">Non-Current Liabilities</td>
                  <td className="p-2 text-right text-[#1a1a1a]"></td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Long-term Loans</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 100,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
                  <td className="p-2 font-semibold text-[#1a1a1a]">
                    Total Liabilities
                  </td>
                  <td className="p-2 text-right font-semibold text-[#1a1a1a]">
                    JOD 300,000
                  </td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a]">Equity / حقوق الملكية</td>
                  <td className="p-2 text-right text-[#1a1a1a]"></td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Share Capital</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 50,000</td>
                </tr>
                <tr className="border-b border-[#e5e7eb]">
                  <td className="p-2 text-[#1a1a1a] pl-4">Retained Earnings</td>
                  <td className="p-2 text-right text-[#1a1a1a]">JOD 350,000</td>
                </tr>
                <tr className="border-b-2 border-ab-primary bg-blue-50">
                  <td className="p-2 font-bold text-[#1a1a1a]">Total Equity</td>
                  <td className="p-2 text-right font-bold text-[#0052ff]">
                    JOD 400,000
                  </td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="p-2 font-bold text-[#1a1a1a]">
                    Total Liabilities & Equity
                  </td>
                  <td className="p-2 text-right font-bold text-[#0052ff]">
                    JOD 700,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Key Ratios */}
      <div className="bg-[#f9fafb] p-4 rounded-lg mb-6">
        <h3 className="font-semibold text-[#1a1a1a] mb-3">Key Financial Ratios</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-ab-gray">Profit Margin</div>
            <div className="font-semibold text-[#1a1a1a]">15.0%</div>
          </div>
          <div>
            <div className="text-ab-gray">Debt-to-Equity</div>
            <div className="font-semibold text-[#1a1a1a]">0.75</div>
          </div>
          <div>
            <div className="text-ab-gray">Current Ratio</div>
            <div className="font-semibold text-[#1a1a1a]">2.0</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-center">
          <div className="text-sm text-ab-gray mb-1">Auditor Signature / توقيع المدقق</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Dr. Khalid Ahmad
          </div>
          <div className="text-xs text-ab-gray mt-1">خالد أحمد</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-ab-gray mb-1">Company Stamp / ختم الشركة</div>
          <div className="w-20 h-20 border-3 border-ab-primary rounded-full flex items-center justify-center bg-blue-50 relative">
            <div className="absolute inset-1 border border-ab-secondary rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-xs font-bold text-[#0052ff]">Jordan</div>
              <div className="text-xs font-bold text-[#003dc4]">Tech</div>
              <div className="text-[10px] text-ab-gray">Solutions</div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 text-center text-xs text-ab-gray border-t border-[#e5e7eb] pt-4">
        This document is for demonstration purposes only. Not an official document.
        <br />
        هذا المستند لأغراض العرض فقط. ليس مستنداً رسمياً.
      </div>
    </div>
  );
}
