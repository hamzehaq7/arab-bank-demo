import { ApplicantData } from "@/lib/types";

interface JordanIDProps {
  data?: ApplicantData;
}

export default function JordanID({ data }: JordanIDProps) {
  const applicant = data || {
    name: "Ahmad Al-Khouri",
    nationalId: "9963745296",
  };

  return (
    <div className="max-w-md mx-auto border-2 border-[#e5e7eb] rounded-lg overflow-hidden bg-white">
      {/* Header with Jordan Coat of Arms */}
      <div className="bg-gradient-to-r from-ab-secondary to-ab-primary p-4 text-center">
        <div className="w-20 h-20 mx-auto mb-2 border-3 border-white rounded-full flex items-center justify-center bg-white/20">
          <span className="text-4xl">👑</span>
        </div>
        <div className="text-white text-sm font-bold mb-1">
          THE HASHEMITE KINGDOM OF JORDAN
        </div>
        <div className="text-white text-xs">المملكة الأردنية الهاشمية</div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="text-lg font-bold text-[#1a1a1a]">NATIONAL IDENTITY CARD</h2>
          <div className="text-sm text-gray-500">البطاقة الشخصية</div>
        </div>

        {/* Photo and Basic Info */}
        <div className="flex gap-4 mb-6">
          {/* Photo placeholder with better styling */}
          <div className="w-32 h-40 bg-[#f9fafb] border-2 border-[#e5e7eb] rounded flex items-center justify-center relative">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-1">👤</div>
              <div className="text-xs">Photo</div>
            </div>
            {/* Signature placeholder on photo */}
            <div className="absolute bottom-1 right-1 text-[8px] text-gray-500 italic">
              Holder's Signature
            </div>
          </div>

          {/* Basic Info */}
          <div className="flex-1 space-y-2 text-sm">
            <div>
              <span className="text-gray-500">Name / الاسم:</span>
              <div className="font-semibold text-[#1a1a1a]">{applicant.name}</div>
              <div className="text-gray-500 text-xs">{applicant.name}</div>
            </div>
            <div>
              <span className="text-gray-500">National No / الرقم الوطني:</span>
              <div className="font-semibold text-[#1a1a1a] font-mono">{applicant.nationalId}</div>
            </div>
            <div>
              <span className="text-gray-500">Sex / الجنس:</span>
              <div className="font-semibold text-[#1a1a1a]">Male / ذكر</div>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="space-y-3 text-sm border-t border-[#e5e7eb] pt-4">
          <div className="flex justify-between">
            <span className="text-gray-500">Date of Birth / تاريخ الميلاد:</span>
            <span className="font-semibold text-[#1a1a1a]">14/05/1985</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Place of Birth / مكان الولادة:</span>
            <span className="font-semibold text-[#1a1a1a]">Amman / عمان</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Mother's Name / اسم الأم:</span>
            <span className="font-semibold text-[#1a1a1a]">Fatima Mohammad</span>
            <div className="text-gray-500 text-xs">فاطمة محمد</div>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Issue Date / تاريخ الإصدار:</span>
            <span className="font-semibold text-[#1a1a1a]">10/01/2022</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Expiry Date / تاريخ الانتهاء:</span>
            <span className="font-semibold text-[#1a1a1a]">09/01/2032</span>
          </div>
        </div>

        {/* Address */}
        <div className="mt-4 p-3 bg-[#f9fafb] rounded-lg border border-[#e5e7eb]">
          <div className="text-sm text-gray-500 mb-1">Address / العنوان:</div>
          <div className="text-sm text-[#1a1a1a]">
            Mecca Street, Building 45, Apt 302, Amman 11181
          </div>
          <div className="text-sm text-gray-500">
            شارع مكة، مبنى 45، شقة 302، عمان 11181
          </div>
        </div>
      </div>

      {/* Footer with Department Stamp */}
      <div className="bg-[#f9fafb] p-3 text-center text-xs text-gray-500 border-t border-[#e5e7eb]">
        <div className="flex justify-between items-center">
          <div>
            <div>Department of Civil Status and Passports</div>
            <div>دائرة الأحوال المدنية والجوازات</div>
          </div>
          <div className="w-12 h-12 border-2 border-ab-primary rounded-full flex items-center justify-center bg-white">
            <div className="text-[8px] text-center text-[#0052ff]">
              Civil<br/>Status
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-2 text-center text-xs text-gray-500 bg-[#f9fafb]">
        This document is for demonstration purposes only. Not an official document.
      </div>
    </div>
  );
}
