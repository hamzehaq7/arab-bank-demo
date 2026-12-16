"use client";

import { useEffect } from "react";
import { XIcon } from "@/components/Icons";

interface DocumentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
  documentContent: React.ReactNode;
}

export default function DocumentViewer({
  isOpen,
  onClose,
  documentName,
  documentContent,
}: DocumentViewerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-[#e5e7eb] rounded-2xl shadow-bank max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-[#e5e7eb]">
          <h3 className="text-lg font-semibold text-[#1a1a1a]">{documentName}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#f3f4f6] rounded-lg transition-colors text-ab-gray hover:text-[#1a1a1a]"
          >
            <XIcon />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-8 bg-[#f9fafb]">
          <div className="bg-white shadow-sm rounded-2xl p-8 border border-[#e5e7eb]">{documentContent}</div>
        </div>
      </div>
    </div>
  );
}
