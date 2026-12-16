"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleCheck, CircleX, FileQuestion, LoaderCircle, Sparkles } from "lucide-react";
import FlowSteps from "@/components/FlowSteps";
import { Badge, Card, buttonStyles } from "@/components/ui";
import { calculateRiskScore, type RiskAssessment, type generateDynamicApplicant } from "@/lib/dynamic-data";
import { PHASES, buildPipeline, type Phase, type PipelineStep } from "@/lib/pipeline";

type Applicant = ReturnType<typeof generateDynamicApplicant>;

const clock = (d: Date) =>
  d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

export default function ProcessingPage() {
  const [loaded, setLoaded] = useState(false);
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [risk, setRisk] = useState<RiskAssessment | null>(null);
  const [current, setCurrent] = useState(0);
  const [completedAt, setCompletedAt] = useState<Date[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [logs, setLogs] = useState<Array<{ time: string; text: string; kind: "step" | "info" | "ok" | "done" }>>([]);
  const [elapsed, setElapsed] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  const steps = useMemo<PipelineStep[]>(
    () => (applicant && risk ? buildPipeline(applicant, risk) : []),
    [applicant, risk]
  );
  const done = steps.length > 0 && current >= steps.length;

  useEffect(() => {
    const stored = localStorage.getItem("applicantData");
    if (stored) {
      const data = JSON.parse(stored) as Applicant;
      setApplicant(data);
      setRisk(calculateRiskScore(data));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!applicant || !risk || steps.length === 0) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();
    const ticker = setInterval(() => setElapsed(performance.now() - start), 100);

    setCurrent(0);
    setCompletedAt([]);
    setLogs([{ time: clock(new Date()), text: `Assessment started for ${applicant.company}`, kind: "info" }]);

    const run = (i: number) => {
      const step = steps[i];
      setLogs((prev) => [
        ...prev,
        { time: clock(new Date()), text: `${step.name}: ${step.action.toLowerCase()}`, kind: "step" },
      ]);
      timers.push(
        setTimeout(() => {
          const now = new Date();
          setCompletedAt((prev) => [...prev, now]);
          setLogs((prev) => [
            ...prev,
            {
              time: clock(now),
              text: step.fields.map(([label, value]) => `${label}: ${value}`).join(" · "),
              kind: "ok",
            },
          ]);
          setCurrent(i + 1);
          if (i + 1 < steps.length) {
            run(i + 1);
          } else {
            clearInterval(ticker);
            setElapsed(performance.now() - start);
            localStorage.setItem("riskAssessment", JSON.stringify(risk));
            localStorage.setItem("applicantData", JSON.stringify({ ...applicant, processedAt: now }));
            setLogs((prev) => [
              ...prev,
              { time: clock(now), text: `Assessment complete · Recommendation: ${risk.recommendation}`, kind: "done" },
            ]);
          }
        }, step.duration)
      );
    };
    timers.push(setTimeout(() => run(0), 400));

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(ticker);
    };
  }, [applicant, risk, steps]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [logs]);

  if (!loaded) return null;

  if (!applicant || !risk) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-line-soft text-muted">
          <FileQuestion className="size-5" aria-hidden />
        </span>
        <h1 className="mt-4 text-lg font-semibold text-ink">No Application in Progress</h1>
        <p className="mt-1.5 text-sm text-muted">Start from the intake screen to run a credit assessment.</p>
        <Link href="/" className={buttonStyles({ className: "mt-6" })}>
          Start New Application
        </Link>
      </div>
    );
  }

  const completedCount = Math.min(current, steps.length);
  const progress = steps.length ? completedCount / steps.length : 0;
  const detailIndex = selected ?? (done ? steps.length - 1 : Math.max(completedCount - 1, 0));
  const detailStep = steps[detailIndex];
  const detailDone = detailIndex < completedCount;

  const phases = (Object.keys(PHASES) as Phase[]).map((phase) => ({
    phase,
    items: steps.map((s, i) => ({ step: s, index: i })).filter(({ step }) => step.phase === phase),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <FlowSteps current={1} />

      <div className="animate-rise-in mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="font-mono text-xs text-muted tabular-nums" translate="no">
            {applicant.applicationId}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
            {done ? "Assessment Complete" : "Analyzing Application"}
          </h1>
          <p className="mt-1.5 truncate text-sm text-muted">
            {applicant.company} · {applicant.sector}
          </p>
        </div>

        {done ? (
          <Link
            href="/results"
            className={buttonStyles({ size: "lg", className: "animate-rise-in self-start sm:self-auto" })}
          >
            View Credit Decision
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <div className="flex items-center gap-2 text-sm text-muted" aria-live="polite">
            <LoaderCircle className="size-4 animate-spin text-brand" aria-hidden />
            <span className="tabular-nums">
              {completedCount} of {steps.length} checks · {(elapsed / 1000).toFixed(1)}s
            </span>
          </div>
        )}
      </div>

      <div
        className="mt-6 h-1 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label="Assessment progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className={`h-full origin-left rounded-full transition-transform duration-500 ease-[var(--ease-out)] ${done ? "bg-success" : "bg-brand"}`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" bodyClassName="p-2">
          {phases.map(({ phase, items }) => (
            <div key={phase} className="py-1">
              <p className="px-3 pb-1 pt-3 text-xs font-medium text-muted">{PHASES[phase]}</p>
              <ul>
                {items.map(({ step, index }) => {
                  const status = index < completedCount ? "done" : index === current ? "active" : "pending";
                  const isSelected = index === detailIndex && status !== "pending";
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        disabled={status === "pending"}
                        onClick={() => setSelected(index === selected ? null : index)}
                        aria-pressed={isSelected}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 disabled:cursor-default ${
                          isSelected ? "bg-brand-soft" : status !== "pending" ? "hover:bg-canvas" : ""
                        }`}
                      >
                        <StatusIcon status={status} />
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block truncate text-sm font-medium transition-colors duration-200 ${
                              status === "pending" ? "text-subtle" : "text-ink"
                            }`}
                          >
                            {step.name}
                          </span>
                          {status === "active" && (
                            <span className="shimmer-text block truncate text-xs">{step.action}…</span>
                          )}
                        </span>
                        {status === "done" && completedAt[index] && (
                          <span className="font-mono text-[11px] text-subtle tabular-nums">
                            {clock(completedAt[index])}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Card>

        <div className="flex flex-col gap-6 lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
          <Card
            title={detailStep?.name ?? "Step Detail"}
            description={detailStep?.action}
            action={
              detailDone ? (
                <Badge tone="success">Done</Badge>
              ) : (
                <Badge tone="brand">Running</Badge>
              )
            }
          >
            {detailStep && detailDone ? (
              <div key={detailStep.id} className="animate-fade-in space-y-4">
                <dl className="divide-y divide-line-soft rounded-lg border border-line-soft">
                  {detailStep.fields.map(([label, value, flag]) => (
                    <div key={label} className="flex items-center justify-between gap-4 px-3 py-2 text-[13px]">
                      <dt className="text-muted">{label}</dt>
                      <dd className="flex items-center gap-1.5 text-right font-medium text-ink tabular-nums">
                        {value}
                        {flag === "pass" && <CircleCheck className="size-3.5 text-success" aria-label="Pass" />}
                        {flag === "fail" && <CircleX className="size-3.5 text-danger" aria-label="Fail" />}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="rounded-lg bg-canvas p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-brand">
                    <Sparkles className="size-3.5" aria-hidden />
                    AI Reasoning
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2 text-pretty">{detailStep.reasoning}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 py-1" aria-hidden>
                <div className="h-3 w-3/4 rounded bg-line-soft" />
                <div className="h-3 w-1/2 rounded bg-line-soft" />
                <div className="h-3 w-2/3 rounded bg-line-soft" />
              </div>
            )}
          </Card>

          <section className="overflow-hidden rounded-xl bg-navy shadow-[var(--shadow-raised)]">
            <header className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <h2 className="text-xs font-medium text-white/80">Activity Log</h2>
              <span className="flex items-center gap-1.5 text-[11px] text-white/50">
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full ${done ? "bg-emerald-400" : "animate-pulse bg-sky-400"}`}
                />
                {done ? "Finished" : "Live"}
              </span>
            </header>
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              className="h-56 overflow-y-auto overscroll-contain px-4 py-3 font-mono text-[11.5px] leading-[1.7]"
            >
              {logs.map((log, i) => (
                <div key={i} className="flex gap-3">
                  <span className="shrink-0 text-white/30 tabular-nums">{log.time}</span>
                  <span
                    className={
                      log.kind === "ok"
                        ? "text-emerald-300/90"
                        : log.kind === "done"
                          ? "font-semibold text-white"
                          : log.kind === "step"
                            ? "text-sky-200"
                            : "text-white/60"
                    }
                  >
                    {log.kind === "ok" ? "✓ " : log.kind === "step" ? "› " : ""}
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: "done" | "active" | "pending" }) {
  if (status === "done") {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
        <Check className="size-3" strokeWidth={3} aria-label="Completed" />
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center">
        <LoaderCircle className="size-[18px] animate-spin text-brand" aria-label="In progress" />
      </span>
    );
  }
  return <span aria-label="Pending" className="size-5 shrink-0 rounded-full border-[1.5px] border-dashed border-line" />;
}
