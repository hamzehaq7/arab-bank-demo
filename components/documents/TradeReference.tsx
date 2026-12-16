import { ApplicantData } from "@/lib/types";

interface TradeReferenceProps {
  data?: ApplicantData;
}

export default function TradeReference({ data }: TradeReferenceProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
  };
  return (
    <div className="max-w-3xl mx-auto border-2 border-[#e5e7eb] p-6 bg-white text-sm">
      {/* Header with Company Logo */}
      <div className="text-center mb-6 border-b-2 border-ab-primary pb-4">
        {/* Company Logo */}
        <div className="w-20 h-20 mx-auto mb-3 border-2 border-green-200 rounded-lg flex items-center justify-center bg-green-50">
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">AFT</div>
            <div className="text-[10px] text-green-600">Al-Faisal Trading</div>
          </div>
        </div>
        <h1 className="text-xl font-bold text-[#1a1a1a]">
          خطاب مرجع تجاري
        </h1>
        <h2 className="text-lg text-[#003dc4]">
          Trade Reference Letter
        </h2>
      </div>

      {/* Date */}
      <div className="text-right mb-6">
        <div className="text-ab-gray">التاريخ / Date</div>
        <div className="font-semibold text-[#1a1a1a]">10/11/2024</div>
      </div>

      {/* To */}
      <div className="mb-6">
        <div className="text-ab-gray mb-1">إلى / To:</div>
        <div className="font-semibold text-[#1a1a1a]">Arab Bank</div>
        <div className="text-[#1a1a1a]">البنك العربي</div>
        <div className="text-ab-gray text-xs">Mecca Street, Amman, Jordan</div>
      </div>

      {/* From */}
      <div className="mb-6 bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
        <div className="text-ab-gray mb-1">من / From:</div>
        <div className="font-semibold text-[#1a1a1a]">Al-Faisal Trading Co.</div>
        <div className="text-ab-gray text-xs">شركة الفيصل للتجارة</div>
        <div className="text-[#1a1a1a]">Abdoun Circle, Building 12, Amman</div>
        <div className="text-[#1a1a1a]">+962 6 555 9876</div>
      </div>

      {/* Subject */}
      <div className="mb-6">
        <div className="text-ab-gray mb-1">الموضوع / Subject:</div>
        <div className="font-semibold text-[#1a1a1a]">
          Trade Reference for {applicant.company}
        </div>
        <div className="text-ab-gray text-xs">
          مرجع تجاري لشركة {applicant.company}
        </div>
      </div>

      {/* Body */}
      <div className="mb-6 space-y-4">
        <p className="text-[#1a1a1a]">
          We are pleased to provide this trade reference for {applicant.company},
          with whom we have been doing business since 2021.
        </p>
        <p className="text-ab-gray text-xs">
          يسرنا تقديم هذا المرجع التجاري لشركة {applicant.company}،
          التي تعاملنا معها في الأعمال منذ عام 2021.
        </p>

        <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <h3 className="font-bold text-[#1a1a1a] mb-3">Business Relationship / علاقة العمل</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">Duration of Relationship / مدة العلاقة</span>
              <span className="font-semibold text-[#1a1a1a]">3 years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">Total Transaction Value / إجمالي قيمة المعاملات</span>
              <span className="font-semibold text-[#1a1a1a]">JOD 450,000+</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">Number of Transactions / عدد المعاملات</span>
              <span className="font-semibold text-[#1a1a1a]">25+</span>
            </div>
          </div>
        </div>

        <div className="bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <h3 className="font-bold text-[#1a1a1a] mb-3">Payment History / سجل السداد</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">On-Time Payment Rate / معدل السداد في الوقت</span>
              <span className="font-semibold text-green-600">95%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">Late Payments / مدفوعات متأخرة</span>
              <span className="font-semibold text-[#1a1a1a]">2 (minor delays)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#1a1a1a]">Credit Terms / شروط الائتمان</span>
              <span className="font-semibold text-[#1a1a1a]">Net 30 days</span>
            </div>
          </div>
        </div>

        <p className="text-[#1a1a1a]">
          Based on our experience, Jordan Tech Solutions LLC has been a reliable business partner
          with excellent payment practices. We recommend them for credit consideration.
        </p>
        <p className="text-ab-gray text-xs">
          بناءً على خبرتنا، كانت شركة حلول تقنية الأردن ذ.م.م شريك عمل موثوق
          مع ممارسات سداد ممتازة. نوصي بها للنظر في الائتمان.
        </p>
      </div>

      {/* Signature and Stamp */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التوقيع / Signature</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Omar Al-Faisal
          </div>
          <div className="text-xs text-ab-gray mt-1">المدير المالي / Finance Manager</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">الختم / Stamp</div>
          <div className="w-16 h-16 border-3 border-green-200 rounded-full flex items-center justify-center bg-green-50 relative">
            <div className="absolute inset-1 border border-green-200 rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-[10px] font-bold text-green-600">Al-Faisal</div>
              <div className="text-[10px] font-bold text-green-600">Trading</div>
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
