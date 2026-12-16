"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  FileText,
  Image as ImageIcon,
  LoaderCircle,
  RotateCcw,
  ScanText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import DocumentViewer from "@/components/DocumentViewer";
import CommercialRegistration from "@/components/documents/CommercialRegistration";
import FinancialStatement from "@/components/documents/FinancialStatement";
import TaxReturn from "@/components/documents/TaxReturn";
import BankStatement from "@/components/documents/BankStatement";
import TradeInvoice from "@/components/documents/TradeInvoice";
import BusinessPlan from "@/components/documents/BusinessPlan";
import TradeReference from "@/components/documents/TradeReference";
import JordanID from "@/components/documents/JordanID";
import FlowSteps from "@/components/FlowSteps";
import { Badge, Card, buttonStyles } from "@/components/ui";
import { generateDynamicApplicant } from "@/lib/dynamic-data";
import { formatCurrencyNoDecimals } from "@/lib/formatters";

type Applicant = ReturnType<typeof generateDynamicApplicant>;

export default function CreditForm() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadApplicant = useCallback(() => {
    const next = generateDynamicApplicant();
    setApplicant(next);
    localStorage.setItem("applicantData", JSON.stringify(next));
    localStorage.removeItem("riskAssessment");
  }, []);

  useEffect(() => {
    loadApplicant();
  }, [loadApplicant]);

  const closeViewer = useCallback(() => setSelectedIndex(null), []);

  if (!applicant) return <IntakeSkeleton />;

  const docs = applicant.documents;
  const selectedDoc = selectedIndex !== null ? docs[selectedIndex] : null;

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

  const handleSubmit = () => {
    setSubmitting(true);
    const submitted = { ...applicant, submittedAt: new Date() };
    localStorage.setItem("applicantData", JSON.stringify(submitted));
    router.push("/processing");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <FlowSteps current={0} />

      <div className="animate-rise-in mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs text-muted tabular-nums" translate="no">
            {applicant.applicationId}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
            Review Application
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-muted text-pretty">
            Confirm the applicant and supporting documents, then run the AI credit assessment.
          </p>
        </div>
        <button
          type="button"
          onClick={loadApplicant}
          className={buttonStyles({ variant: "secondary", size: "sm", className: "self-start sm:self-auto" })}
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Load Another Applicant
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card
          className="animate-rise-in lg:col-span-2 lg:self-start [animation-delay:40ms]"
          title="Supporting Documents"
          description={`${docs.length} of ${docs.length} received · Select a document to preview it`}
          action={
            <Badge tone="success">
              <span className="tabular-nums">{docs.length}/{docs.length}</span> Complete
            </Badge>
          }
          bodyClassName="p-2"
        >
          <ul className="divide-y divide-line-soft">
            {docs.map((doc, index) => {
              const Icon = doc.type === "Image" ? ImageIcon : FileText;
              return (
                <li key={doc.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="group flex w-full items-center gap-4 rounded-lg px-3 py-3 text-left transition-colors duration-150 hover:bg-canvas"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors duration-150 group-hover:border-[#c7d2fe] group-hover:text-brand">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">{doc.name}</span>
                      <span className="block text-xs text-muted tabular-nums">{doc.meta}</span>
                    </span>
                    <span className="hidden sm:block">
                      <Badge tone="success">Received</Badge>
                    </span>
                    <span className="flex items-center gap-1 text-[13px] font-medium text-muted transition-colors duration-150 group-hover:text-brand">
                      <span className="hidden md:inline">Preview</span>
                      <ChevronRight
                        className="size-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        <div className="animate-rise-in flex flex-col gap-6 [animation-delay:80ms] lg:sticky lg:top-24 lg:self-start">
          <Card bodyClassName="p-0">
            <div className="border-b border-line-soft p-5">
              <p className="text-xs font-medium text-muted">Requested Facility</p>
              <p className="mt-1 text-[28px] font-semibold tracking-tight text-ink tabular-nums">
                {formatCurrencyNoDecimals(applicant.requestedCredit)}
              </p>
              <p className="mt-0.5 text-[13px] text-muted">{applicant.purpose}</p>
            </div>
            <dl className="divide-y divide-line-soft px-5 text-sm">
              <SummaryRow label="Company" value={applicant.company} />
              <SummaryRow label="Sector" value={applicant.sector} />
              <SummaryRow label="Authorized Signatory" value={applicant.name} />
              <SummaryRow label="Years Operating" value={`${applicant.yearsInBusiness} years`} />
              <SummaryRow label="Commercial Reg." value={applicant.registrationNumber} mono />
            </dl>
            <div className="border-t border-line-soft p-5">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className={buttonStyles({ size: "lg", className: "w-full" })}
              >
                {submitting ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Sparkles className="size-4" aria-hidden />
                )}
                {submitting ? "Starting Assessment…" : "Run Credit Assessment"}
                {!submitting && <ArrowRight className="size-4" aria-hidden />}
              </button>
              <p className="mt-2.5 text-center text-xs text-muted">Typically completes in under 20 seconds</p>
            </div>
          </Card>

          <Card title="What the Assessment Does" bodyClassName="p-5">
            <ol className="space-y-3.5 text-[13px]">
              <Step icon={ScanText} title="Extracts key data" body="Reads all 8 documents and pulls out financials, identity & trade history." />
              <Step icon={ShieldCheck} title="Checks credit policy" body="Validates integrity and tests against Arab Bank SME lending rules." />
              <Step icon={Sparkles} title="Drafts the decision" body="Produces a weighted risk score, proposed terms & a bilingual memo." />
            </ol>
          </Card>
        </div>
      </div>

      <DocumentViewer
        isOpen={selectedDoc !== null}
        onClose={closeViewer}
        onPrev={selectedIndex !== null && selectedIndex > 0 ? () => setSelectedIndex(selectedIndex - 1) : undefined}
        onNext={
          selectedIndex !== null && selectedIndex < docs.length - 1
            ? () => setSelectedIndex(selectedIndex + 1)
            : undefined
        }
        position={selectedIndex !== null ? { index: selectedIndex, total: docs.length } : undefined}
        documentName={selectedDoc?.name ?? ""}
        documentMeta={selectedDoc?.meta}
        documentContent={selectedDoc ? getDocumentComponent(selectedDoc.id) : null}
      />
    </div>
  );
}

function SummaryRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className={`truncate text-right font-medium text-ink ${mono ? "font-mono text-[13px] tabular-nums" : ""}`}>
        {value}
      </dd>
    </div>
  );
}

function Step({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
        <Icon className="size-3.5" aria-hidden />
      </span>
      <span>
        <span className="block font-medium text-ink">{title}</span>
        <span className="block text-muted text-pretty">{body}</span>
      </span>
    </li>
  );
}

function IntakeSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading application"
      className="animate-fade-in mx-auto max-w-6xl px-4 py-8 [animation-delay:150ms] sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="h-5 w-72 rounded bg-line-soft" />
      <div className="mt-8 h-3 w-32 rounded bg-line-soft" />
      <div className="mt-3 h-7 w-64 rounded bg-line-soft" />
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="h-[560px] rounded-xl border border-line bg-surface lg:col-span-2" />
        <div className="h-[420px] rounded-xl border border-line bg-surface" />
      </div>
    </div>
  );
}
