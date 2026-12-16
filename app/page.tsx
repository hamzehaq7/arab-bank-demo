"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DocumentViewer from "@/components/DocumentViewer";
import CommercialRegistration from "@/components/documents/CommercialRegistration";
import FinancialStatement from "@/components/documents/FinancialStatement";
import TaxReturn from "@/components/documents/TaxReturn";
import BankStatement from "@/components/documents/BankStatement";
import TradeInvoice from "@/components/documents/TradeInvoice";
import BusinessPlan from "@/components/documents/BusinessPlan";
import TradeReference from "@/components/documents/TradeReference";
import JordanID from "@/components/documents/JordanID";
import { generateDynamicApplicant } from "@/lib/dynamic-data";
import { DocumentIcon, ChevronRightIcon } from "@/components/Icons";
import FallingStickers from "@/components/FallingStickers";

export default function CreditForm() {
  const router = useRouter();
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [applicant, setApplicant] = useState<any>(null);

  // Generate dynamic applicant data on page load
  useEffect(() => {
    const dynamicApplicant = generateDynamicApplicant();
    setApplicant(dynamicApplicant);
    // Store for other pages to use
    localStorage.setItem('applicantData', JSON.stringify(dynamicApplicant));
  }, []);

  const getDocumentComponent = (docId: string) => {
    switch (docId) {
      case "commercial-registration":
        return <CommercialRegistration data={applicant} />;
      case "financial-statements":
        return <FinancialStatement data={applicant} />;
      case "tax-return":
        return <TaxReturn data={applicant} />;
      case "bank-statement":
        return <BankStatement data={applicant} />;
      case "trade-invoice":
        return <TradeInvoice data={applicant} />;
      case "business-plan":
        return <BusinessPlan data={applicant} />;
      case "trade-reference":
        return <TradeReference data={applicant} />;
      case "id-document":
        return <JordanID data={applicant} />;
      default:
        return null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/processing");
  };

  if (!applicant) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-ab-gray">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-12 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 relative z-10">
          <h2 className="text-4xl font-bold text-[#1a1a1a] mb-3">
            Credit Application
          </h2>
          <p className="text-lg text-ab-gray mb-2">
            Submit your application for automated processing
          </p>
          {applicant && (
            <p className="text-sm text-gray-500">
              Application ID: {applicant.applicationId}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[#e5e7eb] rounded-2xl p-10 shadow-lg relative z-10">
          <div className="grid grid-cols-1 gap-6">
            {/* Document Uploads */}
            <div>
              <h3 className="text-xl font-semibold text-[#1a1a1a] mb-6">
                Upload Documents
              </h3>
              <p className="text-sm text-ab-gray mb-6">
                Drag & drop or click to upload your documents
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {applicant.documents.map((doc: any, index: number) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedDoc(doc.id)}
                    className="relative flex flex-col items-center justify-center p-8 bg-[#f9fafb] rounded-xl hover:bg-[#f3f4f6] transition-all duration-200 cursor-pointer border-2 border-dashed border-[#d1d5db] hover:border-ab-primary/50 group min-h-[140px] z-10"
                  >
                    <div className="p-3 bg-white rounded-lg group-hover:bg-ab-primary/10 transition-colors mb-3 shadow-sm">
                      <DocumentIcon className="text-ab-gray group-hover:text-ab-primary transition-colors w-8 h-8" />
                    </div>
                    <p className="text-sm font-medium text-[#1a1a1a] text-center mb-1">
                      {doc.name}
                    </p>
                    <p className="text-xs text-ab-gray text-center">
                      {doc.type}
                    </p>
                    <span className="absolute top-3 right-3 text-xs px-2 py-1 bg-green-50 text-green-600 rounded-full border border-green-200">
                      Uploaded
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-[#0052ff] hover:bg-[#003dc4] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                Upload & Process
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Document Viewer Modal */}
      <DocumentViewer
        isOpen={selectedDoc !== null}
        onClose={() => setSelectedDoc(null)}
        documentName={
          selectedDoc
            ? applicant.documents.find((d: any) => d.id === selectedDoc)
                ?.name || ""
            : ""
        }
        documentContent={selectedDoc ? getDocumentComponent(selectedDoc) : null}
      />

      {/* Falling Stickers - Only on homepage */}
      <FallingStickers />
    </div>
  );
}
