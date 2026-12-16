import { ApplicantData } from "@/lib/types";

interface TradeInvoiceProps {
  data?: ApplicantData;
}

export default function TradeInvoice({ data }: TradeInvoiceProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
    taxNumber: "300-123456",
  };
  return (
    <div className="max-w-3xl mx-auto border-2 border-[#e5e7eb] p-8 bg-white">
      {/* Header with Company Logo */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          {/* Company Logo */}
          <div className="w-16 h-16 border-2 border-ab-primary rounded-lg flex items-center justify-center bg-blue-50">
            <div className="text-center">
              <div className="text-sm font-bold text-[#0052ff]">JTS</div>
              <div className="text-[10px] text-[#003dc4]">Jordan Tech</div>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1a1a1a]">فاتورة ضريبية</h1>
            <h2 className="text-xl text-[#003dc4]">TAX INVOICE</h2>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-ab-gray">Invoice No / رقم الفاتورة</div>
          <div className="font-bold text-[#1a1a1a]">INV-2024-0847</div>
          <div className="text-sm text-ab-gray mt-2">الرقم المرجعي</div>
        </div>
      </div>

      {/* Company Info */}
      <div className="grid grid-cols-2 gap-8 mb-6">
        <div className="border-r border-[#e5e7eb] pr-6">
          <div className="text-sm text-ab-gray mb-1">From / من</div>
          <div className="font-bold text-[#1a1a1a]">Jordan Tech Solutions LLC</div>
          <div className="text-sm text-ab-gray">حلول تقنية الأردن ذ.م.م</div>
          <div className="text-sm text-[#1a1a1a] mt-2">
            Mecca Street, Building 45, Amman
          </div>
          <div className="text-sm text-[#1a1a1a]">+962 6 555 1234</div>
          <div className="text-sm text-[#1a1a1a]">info@jordantech.jo</div>
          <div className="mt-2">
            <span className="text-sm text-ab-gray">Tax Number / الرقم الضريبي:</span>
            <span className="font-semibold text-[#1a1a1a] ml-1">300-123456</span>
          </div>
        </div>
        <div>
          <div className="text-sm text-ab-gray mb-1">To / إلى</div>
          <div className="font-bold text-[#1a1a1a]">Al-Faisal Trading Co.</div>
          <div className="text-sm text-ab-gray">شركة الفيصل للتجارة</div>
          <div className="text-sm text-[#1a1a1a] mt-2">
            Abdoun Circle, Building 12, Amman
          </div>
          <div className="text-sm text-[#1a1a1a]">+962 6 555 9876</div>
          <div className="text-sm text-[#1a1a1a]">accounts@alfaisal.jo</div>
        </div>
      </div>

      {/* Invoice Details */}
      <div className="flex justify-between items-center mb-6 bg-[#f9fafb] p-4 rounded-lg">
        <div>
          <div className="text-sm text-ab-gray">Date / التاريخ</div>
          <div className="font-semibold text-[#1a1a1a]">15/11/2024</div>
        </div>
        <div>
          <div className="text-sm text-ab-gray">Due Date / تاريخ الاستحقاق</div>
          <div className="font-semibold text-[#1a1a1a]">15/12/2024</div>
        </div>
        <div>
          <div className="text-sm text-ab-gray">Tax Rate / نسبة الضريبة</div>
          <div className="font-semibold text-[#1a1a1a]">16%</div>
        </div>
      </div>

      {/* Line Items */}
      <table className="w-full mb-6">
        <thead>
          <tr className="bg-ab-primary text-white">
            <th className="text-left p-3">Description / الوصف</th>
            <th className="text-center p-3">Qty / الكمية</th>
            <th className="text-right p-3">Unit Price / سعر الوحدة</th>
            <th className="text-right p-3">Amount / المبلغ</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[#e5e7eb]">
            <td className="p-3">
              <div className="font-medium text-[#1a1a1a]">
                Software Development Services
              </div>
              <div className="text-sm text-ab-gray">خدمات تطوير البرمجيات</div>
            </td>
            <td className="text-center p-3">120</td>
            <td className="text-right p-3">JOD 25.000</td>
            <td className="text-right p-3">JOD 3,000.000</td>
          </tr>
          <tr className="border-b border-[#e5e7eb]">
            <td className="p-3">
              <div className="font-medium text-[#1a1a1a]">
                Cloud Infrastructure Setup
              </div>
              <div className="text-sm text-ab-gray">إعداد البنية التحتية السحابية</div>
            </td>
            <td className="text-center p-3">1</td>
            <td className="text-right p-3">JOD 1,500.000</td>
            <td className="text-right p-3">JOD 1,500.000</td>
          </tr>
          <tr className="border-b border-[#e5e7eb]">
            <td className="p-3">
              <div className="font-medium text-[#1a1a1a]">
                Technical Support & Maintenance
              </div>
              <div className="text-sm text-ab-gray">الدعم الفني والصيانة</div>
            </td>
            <td className="text-center p-3">12</td>
            <td className="text-right p-3">JOD 200.000</td>
            <td className="text-right p-3">JOD 2,400.000</td>
          </tr>
        </tbody>
      </table>

      {/* Totals */}
      <div className="flex justify-end mb-6">
        <div className="w-64 space-y-2">
          <div className="flex justify-between">
            <span className="text-ab-gray">Subtotal / المجموع الفرعي</span>
            <span className="font-semibold text-[#1a1a1a]">JOD 6,900.000</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ab-gray">VAT (16%) / ضريبة القيمة المضافة</span>
            <span className="font-semibold text-[#1a1a1a]">JOD 1,104.000</span>
          </div>
          <div className="flex justify-between border-t-2 border-ab-dark pt-2">
            <span className="font-bold text-[#1a1a1a]">Total / الإجمالي</span>
            <span className="font-bold text-[#0052ff] text-lg">
              JOD 8,004.000
            </span>
          </div>
        </div>
      </div>

      {/* Payment Terms */}
      <div className="bg-[#f9fafb] p-4 rounded-lg mb-6">
        <div className="text-sm text-ab-gray mb-2">Payment Terms / شروط الدفع</div>
        <div className="text-sm text-[#1a1a1a]">
          Payment due within 30 days. Bank transfer to Arab Bank Account:
          JO15AHBK0000000000001234567890
        </div>
        <div className="text-sm text-ab-gray mt-1">
          الدفع خلال 30 يوماً. تحويل بنكي إلى حساب البنك العربي
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-center">
          <div className="text-sm text-ab-gray mb-1">Authorized Signature / التوقيع المعتمد</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Ahmad Al-Khouri
          </div>
          <div className="text-xs text-ab-gray mt-1">أحمد الخوري</div>
        </div>
        <div className="text-center">
          <div className="text-sm text-ab-gray mb-1">Company Stamp / ختم الشركة</div>
          <div className="w-16 h-16 border-3 border-ab-primary rounded-full flex items-center justify-center bg-blue-50 relative">
            <div className="absolute inset-1 border border-ab-secondary rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-[10px] font-bold text-[#0052ff]">Jordan</div>
              <div className="text-[10px] font-bold text-[#003dc4]">Tech</div>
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
