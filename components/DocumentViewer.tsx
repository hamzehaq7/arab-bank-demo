"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, FileText, ShieldCheck, X } from "lucide-react";
import { Badge } from "@/components/ui";

interface DocumentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  position?: { index: number; total: number };
  documentName: string;
  documentMeta?: string;
  documentContent: React.ReactNode;
}

export default function DocumentViewer({
  isOpen,
  onClose,
  onPrev,
  onNext,
  position,
  documentName,
  documentMeta,
  documentContent,
}: DocumentViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, onPrev, onNext]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [documentName]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-[#0b1220]/50 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="document-viewer-title"
        className="animate-dialog-in relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-surface shadow-[var(--shadow-overlay)] ring-1 ring-black/5"
      >
        <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <FileText className="size-[18px]" aria-hidden />
            </span>
            <div className="min-w-0">
              <h2 id="document-viewer-title" className="truncate text-[15px] font-semibold text-ink">
                {documentName}
              </h2>
              {documentMeta && <p className="text-xs text-muted tabular-nums">{documentMeta}</p>}
            </div>
            <span className="hidden sm:block">
              <Badge tone="success">
                <ShieldCheck className="size-3" aria-hidden />
                Verified
              </Badge>
            </span>
          </div>

          <div className="flex items-center gap-1">
            {position && (
              <>
                <span className="mr-1 hidden text-xs text-muted tabular-nums sm:inline">
                  {position.index + 1} of {position.total}
                </span>
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!onPrev}
                  aria-label="Previous document"
                  className="press flex size-8 items-center justify-center rounded-md text-muted hover:bg-line-soft hover:text-ink disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!onNext}
                  aria-label="Next document"
                  className="press flex size-8 items-center justify-center rounded-md text-muted hover:bg-line-soft hover:text-ink disabled:opacity-40"
                >
                  <ChevronRight className="size-4" aria-hidden />
                </button>
                <span aria-hidden className="mx-1 h-5 w-px bg-line" />
              </>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="press flex size-8 items-center justify-center rounded-md text-muted hover:bg-line-soft hover:text-ink"
            >
              <X className="size-4" aria-hidden />
            </button>
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-auto overscroll-contain bg-canvas p-4 sm:p-8">
          <div className="mx-auto rounded-sm bg-white shadow-[var(--shadow-raised)] ring-1 ring-black/5 [&>div]:border-0">
            {documentContent}
          </div>
        </div>
      </div>
    </div>
  );
}
