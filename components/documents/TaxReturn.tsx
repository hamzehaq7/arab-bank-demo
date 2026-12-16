import { ApplicantData } from "@/lib/types";

interface TaxReturnProps {
  data?: ApplicantData;
}

export default function TaxReturn({ data }: TaxReturnProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
    name: "Ahmad Al-Khouri",
    nationalId: "9963745296",
    taxNumber: "300-123456",
    sector: "Technology Services",
    financials: {
      annualRevenue: 1200000,
      netProfit: 180000,
    },
  };
  return (
    <div className="max-w-4xl mx-auto border-2 border-[#e5e7eb] p-6 bg-white text-sm">
      {/* Header with Ministry Logo */}
      <div className="text-center mb-6 border-b-2 border-ab-primary pb-4">
        {/* Ministry Logo Placeholder */}
        <div className="w-16 h-16 mx-auto mb-3 border-2 border-ab-primary rounded-full flex items-center justify-center bg-blue-50">
          <span className="text-3xl">🏛️</span>
        </div>
        <div className="text-lg font-bold text-[#1a1a1a]">
          وزارة المالية / دائرة ضريبة الدخل والمبيعات
        </div>
        <div className="text-base text-[#003dc4]">
          Ministry of Finance / Income & Sales Tax Department
        </div>
        <div className="mt-2 text-xl font-bold text-[#1a1a1a]">
          اقرار ضريبة الدخل السنوي
        </div>
        <div className="text-lg text-[#003dc4]">
          Annual Income Tax Return
        </div>
      </div>

      {/* Form Info */}
      <div className="bg-[#f9fafb] p-4 rounded-lg mb-6 border border-[#e5e7eb]">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-ab-gray">نوع الإقرار / Type of Return</span>
            <div className="font-semibold text-[#1a1a1a]">عادي / Regular</div>
          </div>
          <div>
            <span className="text-ab-gray">الفترة الضريبية / Tax Period</span>
            <div className="font-semibold text-[#1a1a1a]">2024</div>
          </div>
        </div>
      </div>

      {/* Taxpayer Information */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          بيانات المكلف / Taxpayer Information
        </h3>
        <div className="grid grid-cols-2 gap-4 bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <div>
            <span className="text-ab-gray">اسم المكلف / Taxpayer Name</span>
            <div className="font-semibold text-[#1a1a1a]">{applicant.company}</div>
            <div className="text-ab-gray text-xs">{applicant.company}</div>
          </div>
          <div>
            <span className="text-ab-gray">الرقم الضريبي / Tax Identification Number (TIN)</span>
            <div className="font-semibold text-[#1a1a1a] font-mono">{applicant.taxNumber}</div>
          </div>
          <div>
            <span className="text-ab-gray">الرقم الوطني / National ID</span>
            <div className="font-semibold text-[#1a1a1a] font-mono">{applicant.nationalId}</div>
          </div>
          <div>
            <span className="text-ab-gray">العنوان / Address</span>
            <div className="font-semibold text-[#1a1a1a]">Mecca Street, Building 45, Amman</div>
          </div>
          <div>
            <span className="text-ab-gray">طبيعة النشاط / Nature of Activity</span>
            <div className="font-semibold text-[#1a1a1a]">Technology Services</div>
            <div className="text-ab-gray text-xs">خدمات تقنية</div>
          </div>
          <div>
            <span className="text-ab-gray">الجنسية / Nationality</span>
            <div className="font-semibold text-[#1a1a1a]">أردني / Jordanian</div>
          </div>
        </div>
      </div>

      {/* Income Statement */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          بيان الدخل / Income Statement
        </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ab-primary text-white">
              <th className="p-2 text-right">البيان / Description</th>
              <th className="p-2 text-right">المبلغ / Amount (JOD)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right">إجمالي الإيرادات / Total Revenue</td>
              <td className="p-2 text-right font-semibold">1,200,000</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right pl-4">تكلفة البضائع المباعة / Cost of Goods Sold</td>
              <td className="p-2 text-right text-red-600">(720,000)</td>
            </tr>
            <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
              <td className="p-2 text-right font-semibold">إجمالي الربح / Gross Profit</td>
              <td className="p-2 text-right font-semibold">480,000</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right pl-4">المصاريف التشغيلية / Operating Expenses</td>
              <td className="p-2 text-right text-red-600">(250,000)</td>
            </tr>
            <tr className="border-b border-[#e5e7eb] bg-[#f9fafb]">
              <td className="p-2 text-right font-semibold">صافي الربح من النشاط / Net Profit from Business</td>
              <td className="p-2 text-right font-semibold">230,000</td>
            </tr>
            <tr className="border-b border-[#e5e7eb]">
              <td className="p-2 text-right pl-4">المصاريف المالية / Financial Expenses</td>
              <td className="p-2 text-right text-red-600">(50,000)</td>
            </tr>
            <tr className="border-b-2 border-ab-primary bg-blue-50">
              <td className="p-2 text-right font-bold">صافي الدخل الخاضع للضريبة / Taxable Net Income</td>
              <td className="p-2 text-right font-bold text-[#0052ff]">180,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tax Calculation */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          حساب الضريبة / Tax Calculation
        </h3>
        <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">الدخل الخاضع للضريبة / Taxable Income</span>
              <span className="font-semibold text-[#1a1a1a]">JOD 180,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">نسبة الضريبة / Tax Rate</span>
              <span className="font-semibold text-[#1a1a1a]">14%</span>
            </div>
            <div className="flex justify-between border-t border-gray-300 pt-2">
              <span className="font-bold text-[#1a1a1a]">ضريبة الدخل المستحقة / Income Tax Due</span>
              <span className="font-bold text-[#0052ff]">JOD 25,200</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">الاقتطاعات الشهرية / Monthly Withholdings</span>
              <span className="font-semibold text-[#1a1a1a]">(JOD 18,000)</span>
            </div>
            <div className="flex justify-between border-t-2 border-ab-primary pt-2">
              <span className="font-bold text-[#1a1a1a]">المبلغ المتبقي للدفع / Balance Due</span>
              <span className="font-bold text-[#0052ff]">JOD 7,200</span>
            </div>
          </div>
        </div>
      </div>

      {/* Declaration */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-6">
        <p className="text-xs text-ab-gray mb-2">
          أقر بأن جميع المعلومات الواردة في هذا الإقرار صحيحة ودقيقة وكاملة، وأنني أدرجت جميع الدخول الخاضعة للضريبة وأن العنوان المذكور صالح للإشعار وفقاً للقانون.
        </p>
        <p className="text-xs text-ab-gray">
          I hereby certify that all information given in this declaration is true, correct and complete, that I have included all taxable incomes and that the address provided is valid for notification in accordance with the law.
        </p>
      </div>

      {/* Signature and Stamp */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التاريخ / Date</div>
          <div className="font-semibold text-[#1a1a1a]">15/03/2025</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التوقيع / Signature</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Ahmad Al-Khouri
          </div>
          <div className="text-xs text-ab-gray mt-1">أحمد الخوري</div>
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
