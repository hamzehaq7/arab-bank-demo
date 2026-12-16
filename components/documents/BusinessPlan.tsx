import { ApplicantData } from "@/lib/types";

interface BusinessPlanProps {
  data?: ApplicantData;
}

export default function BusinessPlan({ data }: BusinessPlanProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
    requestedCredit: 500000,
    financials: {
      annualRevenue: 1200000,
    },
  };
  return (
    <div className="max-w-4xl mx-auto border-2 border-[#e5e7eb] p-6 bg-white text-sm">
      {/* Header with Company Logo */}
      <div className="text-center mb-6 border-b-2 border-ab-primary pb-4">
        {/* Company Logo */}
        <div className="w-20 h-20 mx-auto mb-3 border-2 border-ab-primary rounded-lg flex items-center justify-center bg-blue-50">
          <div className="text-center">
            <div className="text-lg font-bold text-[#0052ff]">JTS</div>
            <div className="text-[10px] text-[#003dc4]">Jordan Tech</div>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">
          خطة العمل التجارية
        </h1>
        <h2 className="text-xl text-[#003dc4]">
          Business Plan
        </h2>
        <div className="mt-2 text-ab-gray">
          {applicant.company}
        </div>
        <div className="text-ab-gray text-xs">
          {applicant.company}
        </div>
      </div>

      {/* Executive Summary */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          الملخص التنفيذي / Executive Summary
        </h3>
        <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <p className="text-[#1a1a1a] mb-2">
            Jordan Tech Solutions LLC is a leading technology services company based in Amman, Jordan,
            specializing in software development, cloud infrastructure, and IT consulting.
          </p>
          <p className="text-ab-gray text-xs">
            حلول تقنية الأردن ذ.م.م هي شركة رائدة في خدمات التكنولوجيا مقرها عمان، الأردن،
            متخصصة في تطوير البرمجيات والبنية التحتية السحابية والاستشارات التقنية.
          </p>
        </div>
      </div>

      {/* Company Overview */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          نظرة عامة على الشركة / Company Overview
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <div className="text-ab-gray text-xs">تاريخ التأسيس / Established</div>
            <div className="font-semibold text-[#1a1a1a]">2017</div>
          </div>
          <div className="bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <div className="text-ab-gray text-xs">الموظفون / Employees</div>
            <div className="font-semibold text-[#1a1a1a]">45</div>
          </div>
          <div className="bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <div className="text-ab-gray text-xs">العملاء الحاليين / Current Clients</div>
            <div className="font-semibold text-[#1a1a1a]">120+</div>
          </div>
          <div className="bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <div className="text-ab-gray text-xs">المشاريع المنجزة / Projects Completed</div>
            <div className="font-semibold text-[#1a1a1a]">350+</div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          الخدمات / Services
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <span className="text-[#0052ff]">•</span>
            <div>
              <div className="font-semibold text-[#1a1a1a]">Software Development</div>
              <div className="text-ab-gray text-xs">تطوير البرمجيات</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <span className="text-[#0052ff]">•</span>
            <div>
              <div className="font-semibold text-[#1a1a1a]">Cloud Infrastructure</div>
              <div className="text-ab-gray text-xs">البنية التحتية السحابية</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <span className="text-[#0052ff]">•</span>
            <div>
              <div className="font-semibold text-[#1a1a1a]">IT Consulting</div>
              <div className="text-ab-gray text-xs">الاستشارات التقنية</div>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-[#f9fafb] p-3 rounded-lg border border-[#e5e7eb]">
            <span className="text-[#0052ff]">•</span>
            <div>
              <div className="font-semibold text-[#1a1a1a]">Technical Support</div>
              <div className="text-ab-gray text-xs">الدعم الفني</div>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Projections */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          التوقعات المالية / Financial Projections
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ab-primary text-white">
              <th className="p-2 text-right">السنة / Year</th>
              <th className="p-2 text-right">2024</th>
              <th className="p-2 text-right">2025 (Projected)</th>
              <th className="p-2 text-right">2026 (Projected)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right">الإيرادات / Revenue</td>
              <td className="p-2 text-right">JOD 1,200,000</td>
              <td className="p-2 text-right">JOD 1,500,000</td>
              <td className="p-2 text-right">JOD 1,800,000</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right">صافي الربح / Net Profit</td>
              <td className="p-2 text-right">JOD 180,000</td>
              <td className="p-2 text-right">JOD 225,000</td>
              <td className="p-2 text-right">JOD 270,000</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right">هامش الربح / Profit Margin</td>
              <td className="p-2 text-right">15%</td>
              <td className="p-2 text-right">15%</td>
              <td className="p-2 text-right">15%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Purpose of Credit */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          غرض الائتمان المطلوب / Purpose of Requested Credit
        </h3>
        <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <p className="text-[#1a1a1a] mb-2">
            The requested credit of JOD {applicant.requestedCredit.toLocaleString()} will be used for working capital expansion
            to support growing client demand and fund new project initiatives.
          </p>
          <p className="text-ab-gray text-xs">
            سيتم استخدام الائتمان المطلوب بقيمة 500,000 دينار أردني لتوسيع رأس المال العامل
            لدعم الطلب المتزايد من العملاء وتمويل مبادرات المشاريع الجديدة.
          </p>
        </div>
      </div>

      {/* Signature and Stamp */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التاريخ / Date</div>
          <div className="font-semibold text-[#1a1a1a]">15/11/2024</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التوقيع / Signature</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Ahmad Al-Khouri
          </div>
          <div className="text-xs text-ab-gray mt-1">المدير العام / General Manager</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">الختم / Stamp</div>
          <div className="w-16 h-16 border-3 border-ab-primary rounded-full flex items-center justify-center bg-blue-50 relative">
            <div className="absolute inset-1 border border-ab-secondary rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-[10px] font-bold text-[#0052ff]">Jordan</div>
              <div className="text-[10px] font-bold text-[#003dc4]">Tech</div>
              <div className="text-[10px] text-ab-gray">Solutions</div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 text-center text-xs text-ab-gray border-t border-[#e5e7eb] pt-3">
        This document is for demonstration purposes only. Not an official document.
        <br />
        هذا المستند لأغراض العرض فقط. ليس مستنداً رسمياً.
      </div>
    </div>
  );
}
