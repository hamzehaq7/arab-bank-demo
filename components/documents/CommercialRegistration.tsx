import { ApplicantData } from "@/lib/types";

interface CommercialRegistrationProps {
  data?: ApplicantData;
}

export default function CommercialRegistration({ data }: CommercialRegistrationProps) {
  const applicant = data || {
    company: "Jordan Tech Solutions LLC",
    name: "Ahmad Mohammad Al-Khouri",
    nationalId: "9963745296",
    registrationNumber: "CR-2024-0047215",
    sector: "Technology / IT Services",
  };

  return (
    <div className="max-w-2xl mx-auto border-2 border-[#d1d5db] p-8 bg-white">
      {/* Header with Logo */}
      <div className="text-center mb-6">
        {/* Jordan Coat of Arms Placeholder */}
        <div className="w-16 h-16 mx-auto mb-3 border-2 border-[#0052ff] rounded-full flex items-center justify-center bg-blue-50">
          <span className="text-3xl">👑</span>
        </div>
        <div className="text-2xl font-bold text-[#1a1a1a] mb-2">
          THE HASHEMITE KINGDOM OF JORDAN
        </div>
        <div className="text-lg text-gray-500 mb-1">المملكة الأردنية الهاشمية</div>
        <div className="text-base font-semibold text-[#003dc4]">
          Ministry of Industry, Trade and Supply
        </div>
        <div className="text-sm text-gray-500">وزارة الصناعة والتجارة والتزويد</div>
        <div className="text-sm text-gray-500 mt-1">Commercial Registration Department</div>
        <div className="text-sm text-gray-500">دائرة تسجيل الشركات</div>
      </div>

      {/* Certificate Title */}
      <div className="text-center mb-8 bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
        <h1 className="text-2xl font-bold text-[#1a1a1a]">
          COMMERCIAL REGISTRATION CERTIFICATE
        </h1>
        <div className="text-sm text-[#003dc4] mt-1">شهادة السجل التجاري</div>
      </div>

      {/* Registration Details */}
      <div className="space-y-4 mb-8">
        <div className="flex justify-between border-b border-[#e5e7eb] pb-2">
          <span className="font-semibold text-gray-600">Registration No / رقم التسجيل:</span>
          <span className="text-gray-900 font-mono">{applicant.registrationNumber}</span>
        </div>
        <div className="flex justify-between border-b border-[#e5e7eb] pb-2">
          <span className="font-semibold text-gray-600">Date of Issue / تاريخ الإصدار:</span>
          <span className="text-gray-900">15/03/2024</span>
        </div>
        <div className="flex justify-between border-b border-[#e5e7eb] pb-2">
          <span className="font-semibold text-gray-600">Valid Until / صالح حتى:</span>
          <span className="text-gray-900">14/03/2029</span>
        </div>
      </div>

      {/* Company Information */}
      <div className="bg-[#f9fafb] p-6 rounded-lg mb-8 border border-[#e5e7eb]">
        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Company Details / بيانات الشركة</h2>
        <div className="space-y-3">
          <div>
            <span className="font-semibold text-gray-600">Company Name / اسم الشركة:</span>
            <span className="ml-2 text-gray-900 font-semibold">
              {applicant.company}
            </span>
          </div>
          <div className="text-right text-gray-500 text-sm">
            {applicant.company}
          </div>
          <div>
            <span className="font-semibold text-gray-600">Trade Name / الاسم التجاري:</span>
            <span className="ml-2 text-gray-900">{applicant.company}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-600">Legal Form / الشكل القانوني:</span>
            <span className="ml-2 text-gray-900">Limited Liability Company</span>
            <div className="text-gray-500 text-xs">شركة ذات مسؤولية محدودة</div>
          </div>
          <div>
            <span className="font-semibold text-gray-600">Address / العنوان:</span>
            <span className="ml-2 text-gray-900">
              Mecca Street, Building 45, 3rd Floor, Amman 11181
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-600">Activity / النشاط:</span>
            <span className="ml-2 text-gray-900">
              {applicant.sector}
            </span>
          </div>
          <div className="text-right text-gray-500 text-sm">
            {applicant.sector}
          </div>
          <div>
            <span className="font-semibold text-gray-600">Capital / رأس المال:</span>
            <span className="ml-2 text-gray-900 font-semibold">JOD 50,000</span>
          </div>
        </div>
      </div>

      {/* Owner Information */}
      <div className="bg-[#f9fafb] p-6 rounded-lg mb-8 border border-[#e5e7eb]">
        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Owner/Manager / المالك/المدير</h2>
        <div className="space-y-3">
          <div>
            <span className="font-semibold text-gray-600">Name / الاسم:</span>
            <span className="ml-2 text-gray-900 font-semibold">{applicant.name}</span>
          </div>
          <div className="text-right text-gray-500 text-sm">
            {applicant.name}
          </div>
          <div>
            <span className="font-semibold text-gray-600">National ID / الرقم الوطني:</span>
            <span className="ml-2 text-gray-900 font-mono">{applicant.nationalId}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-600">Position / المركز:</span>
            <span className="ml-2 text-gray-900">General Manager</span>
            <div className="text-gray-500 text-xs">المدير العام</div>
          </div>
        </div>
      </div>

      {/* Footer with Signature and Seal */}
      <div className="flex justify-between items-end mt-8 pt-6 border-t-2 border-[#e5e7eb]">
        <div className="text-center w-1/2">
          <div className="text-sm text-gray-500 mb-1">Director General / المدير العام</div>
          {/* Signature */}
          <div className="text-2xl font-script text-gray-900 italic" style={{ fontFamily: 'cursive' }}>
            Dr. Mahmoud Al-Rashid
          </div>
          <div className="text-sm text-gray-500 mt-1">محمد الرشيد</div>
        </div>
        <div className="text-center w-1/2">
          <div className="text-sm text-gray-500 mb-1">Official Seal / الختم الرسمي</div>
          {/* Official Seal */}
          <div className="w-24 h-24 mx-auto border-4 border-[#0052ff] rounded-full flex items-center justify-center bg-blue-50 relative">
            <div className="absolute inset-2 border-2 border-[#003dc4] rounded-full"></div>
            <div className="text-center z-10">
              <div className="text-xs font-bold text-[#0052ff]">وزارة الصناعة</div>
              <div className="text-xs font-bold text-[#003dc4]">Ministry of Industry</div>
              <div className="text-[10px] text-gray-500">Jordan</div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 text-center text-xs text-gray-400 border-t border-[#2a2a3a] pt-4">
        This document is for demonstration purposes only. Not an official document.
        <br />
        هذا المستند لأغراض العرض فقط. ليس مستنداً رسمياً.
      </div>
    </div>
  );
}
