import { ApplicantData } from "@/lib/types";

interface BankStatementProps {
  data?: ApplicantData;
}

export default function BankStatement({ data }: BankStatementProps) {
  const applicant = data || {
    name: "Ahmad Mohammad Al-Khouri",
    company: "Jordan Tech Solutions LLC",
    financials: {
      annualRevenue: 1200000,
    },
  };
  return (
    <div className="max-w-4xl mx-auto border-2 border-[#e5e7eb] p-6 bg-white text-sm">
      {/* Header with Bank Logo */}
      <div className="flex justify-between items-start mb-6 border-b-2 border-ab-primary pb-4">
        <div className="flex items-center gap-4">
          {/* Arab Bank Logo Placeholder */}
          <div className="w-16 h-16 border-2 border-ab-primary rounded-lg flex items-center justify-center bg-blue-50">
            <div className="text-center">
              <div className="text-xs font-bold text-[#0052ff]">ARAB</div>
              <div className="text-xs font-bold text-[#003dc4]">BANK</div>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1a1a1a]">كشف حساب</h1>
            <h2 className="text-lg text-[#003dc4]">Account Statement</h2>
            <div className="text-xs text-ab-gray">البنك العربي</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-ab-gray">التاريخ / Date</div>
          <div className="font-semibold text-[#1a1a1a]">30-11-2024</div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-[#f9fafb] p-4 rounded-lg mb-6 border border-[#e5e7eb]">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-ab-gray">اسم صاحب الحساب / Customer Name</span>
            <div className="font-semibold text-[#1a1a1a]">{applicant.name}</div>
            <div className="text-ab-gray text-xs">{applicant.name}</div>
          </div>
          <div>
            <span className="text-ab-gray">رقم الحساب / Account No.</span>
            <div className="font-semibold text-[#1a1a1a] font-mono">JO15AHBK0000000000001234567890</div>
          </div>
          <div>
            <span className="text-ab-gray">نوع الحساب / Account Type</span>
            <div className="font-semibold text-[#1a1a1a]">Current Account - Commercial</div>
            <div className="text-ab-gray text-xs">حساب جاري - تجاري</div>
          </div>
          <div>
            <span className="text-ab-gray">الفرع / Branch</span>
            <div className="font-semibold text-[#1a1a1a]">Mecca Street Branch / Amman</div>
            <div className="text-ab-gray text-xs">فرع شارع مكة / عمان</div>
          </div>
        </div>
      </div>

      {/* JODIC Notice */}
      <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg mb-6 text-center">
        <p className="text-xs text-ab-gray">
          الودائع لدينا مضمونة وفق أحكام قانون مؤسسة ضمان الودائع بحد أقصى خمسون ألف دينار
        </p>
        <p className="text-xs text-ab-gray">
          Customer deposits are insured up to a maximum JOD fifty thousand in accordance with the provisions of JODIC's law.
        </p>
      </div>

      {/* Account Summary */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          ملخص الحساب / Account Summary
        </h3>
        <div className="grid grid-cols-4 gap-4 bg-[#f9fafb] p-4 rounded-lg border border-[#e5e7eb]">
          <div className="text-center">
            <div className="text-ab-gray text-xs">الرصيد الافتتاحي</div>
            <div className="font-semibold text-[#1a1a1a]">Opening Balance</div>
            <div className="text-lg font-bold text-[#0052ff]">JOD 85,420</div>
          </div>
          <div className="text-center">
            <div className="text-ab-gray text-xs">إجمالي المدين</div>
            <div className="font-semibold text-[#1a1a1a]">Total Debits</div>
            <div className="text-lg font-bold text-red-600">JOD 245,680</div>
          </div>
          <div className="text-center">
            <div className="text-ab-gray text-xs">إجمالي الدائن</div>
            <div className="font-semibold text-[#1a1a1a]">Total Credits</div>
            <div className="text-lg font-bold text-green-600">JOD 260,200</div>
          </div>
          <div className="text-center">
            <div className="text-ab-gray text-xs">الرصيد النهائي</div>
            <div className="font-semibold text-[#1a1a1a]">Closing Balance</div>
            <div className="text-lg font-bold text-[#0052ff]">JOD 99,940</div>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="mb-6">
        <h3 className="font-bold text-[#1a1a1a] mb-3 border-b border-[#e5e7eb] pb-2">
          الحركات المالية / Transactions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ab-primary text-white">
                <th className="p-2 text-right">التاريخ / Date</th>
                <th className="p-2 text-right">التفاصيل / Description</th>
                <th className="p-2 text-right">مدين / Debit</th>
                <th className="p-2 text-right">دائن / Credit</th>
                <th className="p-2 text-right">الرصيد / Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">01-11-2024</td>
                <td className="p-2 text-right">رصيد مدور / Brought Forward</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right font-semibold">85,420.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">05-11-2024</td>
                <td className="p-2 text-right">إيداع نقدي / Cash Deposit</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right text-green-600">50,000.000</td>
                <td className="p-2 text-right font-semibold">135,420.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">10-11-2024</td>
                <td className="p-2 text-right">تحويل لشركة Zain Jordan / Transfer to Zain</td>
                <td className="p-2 text-right text-red-600">2,500.000</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right font-semibold">132,920.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">15-11-2024</td>
                <td className="p-2 text-right">تحويل وارد من عميل / Inward Transfer from Client</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right text-green-600">45,000.000</td>
                <td className="p-2 text-right font-semibold">177,920.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">20-11-2024</td>
                <td className="p-2 text-right">فاتورة الكهرباء / Electricity Bill</td>
                <td className="p-2 text-right text-red-600">1,200.000</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right font-semibold">176,720.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">25-11-2024</td>
                <td className="p-2 text-right">رواتب الموظفين / Staff Salaries</td>
                <td className="p-2 text-right text-red-600">35,000.000</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right font-semibold">141,720.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">28-11-2024</td>
                <td className="p-2 text-right">إيداع نقدي / Cash Deposit</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right text-green-600">80,000.000</td>
                <td className="p-2 text-right font-semibold">221,720.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="p-2 text-right">30-11-2024</td>
                <td className="p-2 text-right">سداد مستحقات موردين / Supplier Payments</td>
                <td className="p-2 text-right text-red-600">121,780.000</td>
                <td className="p-2 text-right"></td>
                <td className="p-2 text-right font-semibold">99,940.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer with Signature and Stamp */}
      <div className="flex justify-between items-end pt-4 border-t border-[#e5e7eb]">
        <div className="text-xs text-ab-gray">
          <div>عدد الحركات / Number of Transactions: 7</div>
          <div>مجموع الحركات / Amount of Transactions: JOD 260,200</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">التوقيع / Signature</div>
          <div className="text-xl font-script text-[#1a1a1a] italic" style={{ fontFamily: 'cursive' }}>
            Branch Manager
          </div>
          <div className="text-xs text-ab-gray mt-1">مدير الفرع</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-ab-gray mb-1">الختم / Stamp</div>
          <div className="w-16 h-16 border-3 border-ab-primary rounded-full flex items-center justify-center bg-blue-50 relative">
            <div className="absolute inset-1 border border-ab-secondary rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-[10px] font-bold text-[#0052ff]">ARAB</div>
              <div className="text-[10px] font-bold text-[#003dc4]">BANK</div>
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
