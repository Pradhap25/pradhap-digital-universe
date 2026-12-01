import { motion } from 'framer-motion';
import { ArrowDown, Bell, Bot, Camera, Clock, FileCheck2, ScanLine, Sun, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/components/ui/cn';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type {
  CaseStudyArchitectureNode,
  CaseStudyChatbotPreview,
  CaseStudyDustLevel,
  CaseStudySolarMonitoringPreview,
  CaseStudyTrafficMonitoringPreview,
  ProjectItem,
} from '@/types/portfolio';

interface ProjectsWorldSectionProps {
  projects: ProjectItem[];
  onProjectChange?: (projectId: string) => void;
}

const ACCENT_STYLES: Record<'cyan' | 'blue' | 'purple', string> = {
  cyan: 'border-[#FFD700]/45 bg-[#A67C00]/15 text-[#FFE58A]',
  blue: 'border-[#C77DFF]/45 bg-[#650078]/25 text-[#FFF8FF]',
  purple: 'border-[#F000D0]/45 bg-[#D000B5]/15 text-[#FF4DE1]',
};

function cleanText(value?: string): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

function cleanList(items?: string[]): string[] {
  return (items ?? []).map((item) => item.trim()).filter((item) => item.length > 0);
}

function ArchitectureLayerTag({ label }: { label?: string }) {
  if (!label) return null;
  return (
    <span className="mb-2 inline-block rounded-full border border-[#4B2458] bg-[#190D22]/90 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFE58A]">
      {label}
    </span>
  );
}

function ArchitectureFlowDiagram({
  nodes,
}: {
  nodes: CaseStudyArchitectureNode[];
}) {
  return (
    <div
      aria-label="System Architecture Flowchart"
      className="flex flex-col items-center py-2"
    >
      {nodes.map((node, idx) => {
        const accent = node.accent ?? 'cyan';
        const showConnectorAfter = idx < nodes.length - 1;
        const keyBase = `${idx}-${node.layerLabel ?? node.type}`;

        return (
          <div key={keyBase} className="flex w-full flex-col items-center">
            <ArchitectureLayerTag label={node.layerLabel} />

            {node.type === 'single' ? (
              <div
                className={cn(
                  'w-full max-w-xl rounded-xl border px-4 py-3 text-center',
                  ACCENT_STYLES[accent],
                )}
              >
                <p className="text-sm font-semibold text-white">{node.title}</p>
                {node.subtitle ? (
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    {node.subtitle}
                  </p>
                ) : null}
                {node.subItems && node.subItems.length > 0 ? (
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {node.subItems.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-[#4B2458] bg-[#16091D]/85 px-2.5 py-1 text-xs text-[#D3C5D8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : node.type === 'chain' ? (
              <div className="flex w-full max-w-md flex-col items-center">
                {node.steps.map((step, stepIdx) => (
                  <div key={step} className="flex w-full flex-col items-center">
                    <div
                      className={cn(
                        'w-full rounded-xl border px-4 py-2.5 text-center text-xs font-medium text-white sm:text-sm',
                        ACCENT_STYLES[accent],
                      )}
                    >
                      {step}
                    </div>
                    {stepIdx < node.steps.length - 1 ? (
                      <div className="flex flex-col items-center py-1 text-[#FFD700]/80" aria-hidden="true">
                        <div className="h-2 w-px bg-[#4B2458]" />
                        <ArrowDown className="h-3 w-3" />
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex w-full max-w-2xl flex-col items-center">
                {node.title ? (
                  <>
                    <div
                      className={cn(
                        'w-full max-w-md rounded-xl border px-4 py-2.5 text-center',
                        ACCENT_STYLES[accent],
                      )}
                    >
                      <p className="text-sm font-semibold text-white">{node.title}</p>
                    </div>
                    <div className="flex h-5 w-full max-w-md items-start justify-center" aria-hidden="true">
                      <div className="h-2.5 w-px bg-slate-600" />
                    </div>
                    <div
                      className="hidden h-px w-[52%] bg-gradient-to-r from-[#FFD700]/55 via-[#4B2458] to-[#F000D0]/55 sm:block"
                      aria-hidden="true"
                    />
                  </>
                ) : null}

                <div className="grid w-full gap-3 pt-1 sm:grid-cols-2 sm:gap-4 sm:pt-0">
                  {node.branches.map((branch) => {
                    const branchAccent = branch.accent ?? accent;
                    return (
                      <div key={branch.label} className="flex flex-col items-center">
                        {node.title ? (
                          <div className="hidden h-3 w-px bg-slate-600 sm:block" aria-hidden="true" />
                        ) : null}
                        <div
                          className={cn(
                            'w-full rounded-xl border px-3.5 py-3 text-center',
                            ACCENT_STYLES[branchAccent],
                          )}
                        >
                          <p className="text-xs font-semibold text-white sm:text-sm">
                            {branch.label}
                          </p>
                          {branch.subItems && branch.subItems.length > 0 ? (
                            <ul className="mt-2.5 space-y-1.5 border-t border-slate-700/60 pt-2.5 text-left text-xs text-slate-300">
                              {branch.subItems.map((subItem) => (
                                <li key={subItem} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FFD700]" />
                                  <span>{subItem}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {showConnectorAfter ? (
              <div className="flex flex-col items-center py-2 text-[#FFD700]/85" aria-hidden="true">
                <div className="h-3 w-px bg-[#4B2458]" />
                <ArrowDown className="h-3.5 w-3.5" />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function ChatbotFeaturePreview({ preview }: { preview: CaseStudyChatbotPreview }) {
  return (
    <div className="mt-6 rounded-2xl border border-[#4B2458] bg-[#16091D]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-base font-semibold text-[#FFF8FF] sm:text-lg">{preview.title}</h4>
        <span className="rounded-full border border-[#FFD700]/45 bg-[#A67C00]/20 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFE58A]">
          Illustrative Preview
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#D3C5D8] sm:text-sm">
        {preview.description}
      </p>
      <p className="mt-2 font-mono text-[11px] text-[#C77DFF]">
        {preview.disclaimer}
      </p>

      <div className="mt-5 space-y-5">
        {preview.examples.map((example) => (
          <div
            key={example.userMessage}
            className="space-y-3 rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4"
          >
            {/* User Bubble */}
            <div className="flex items-start justify-end gap-2.5">
              <div className="max-w-md rounded-xl border border-[#C77DFF]/45 bg-[#650078]/25 px-3.5 py-2.5 text-xs text-[#FFF8FF] sm:text-sm">
                <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[#C77DFF]">
                  User (Example)
                </p>
                <p>&ldquo;{example.userMessage}&rdquo;</p>
              </div>
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#C77DFF]/40 bg-[#650078]/30 text-[#C77DFF]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            {/* AI Assistant Bubble */}
            <div className="flex items-start gap-2.5">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#FFD700]/45 bg-[#A67C00]/20 text-[#FFD700]">
                <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div className="max-w-lg rounded-xl border border-[#4B2458] bg-[#0B0610]/85 px-3.5 py-2.5 text-xs text-[#FFF8FF] sm:text-sm">
                <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[#FFD700]">
                  AI Assistant (Illustrative Output)
                </p>
                <p className="text-[#FFF8FF]">{example.assistantIntro}</p>
                <ul className="mt-2 space-y-1 text-[#D3C5D8]">
                  {example.assistantPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F000D0]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const DUST_VISUAL_STYLE: Record<
  CaseStudyDustLevel['level'],
  { border: string; overlay: string; badge: string }
> = {
  clean: {
    border: 'border-[#C77DFF]/40',
    overlay: 'bg-transparent',
    badge: 'text-[#C77DFF]',
  },
  low: {
    border: 'border-[#F000D0]/35',
    overlay: 'bg-amber-200/12',
    badge: 'text-[#FF4DE1]',
  },
  moderate: {
    border: 'border-[#FFD700]/40',
    overlay: 'bg-amber-300/25',
    badge: 'text-[#FFE58A]',
  },
  high: {
    border: 'border-[#FFC000]/55',
    overlay: 'bg-amber-400/45',
    badge: 'text-[#FFD700]',
  },
};

function DustComparisonGrid({ levels }: { levels: CaseStudyDustLevel[] }) {
  return (
    <div className="pt-2">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#FFD700]">
        Visual Condition Comparison (Illustrative)
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {levels.map((item) => {
          const style = DUST_VISUAL_STYLE[item.level];
          return (
            <div
              key={item.level}
              className={cn(
                'rounded-xl border bg-[#16091D]/85 p-3.5',
                style.border,
              )}
            >
              {/* Stylized mini photovoltaic cell surface */}
              <div className="relative h-14 overflow-hidden rounded-lg border border-[#4B2458] bg-[#190D22]">
                <div
                  aria-hidden="true"
                  className="grid h-full w-full grid-cols-6 grid-rows-2 gap-px bg-[#D000B5]/20 p-px"
                >
                  {Array.from({ length: 12 }).map((_, cellIdx) => (
                    <div key={cellIdx} className="bg-[#24102D]/95" />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className={cn('pointer-events-none absolute inset-0', style.overlay)}
                />
              </div>
              <p className={cn('mt-2.5 text-xs font-semibold sm:text-sm', style.badge)}>
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#A995B2]">{item.caption}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SolarMonitoringFeaturePreview({
  preview,
}: {
  preview: CaseStudySolarMonitoringPreview;
}) {
  return (
    <div className="mt-6 rounded-2xl border border-[#4B2458] bg-[#16091D]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-base font-semibold text-[#FFF8FF] sm:text-lg">{preview.title}</h4>
        <span className="rounded-full border border-[#FFD700]/45 bg-[#A67C00]/20 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFE58A]">
          Illustrative Preview
        </span>
      </div>
      <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#C77DFF]">
        {preview.disclaimer}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {/* 1. Solar Farm Overview */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FFE58A] sm:text-sm">
              {preview.farmOverviewTitle}
            </p>
            <Camera className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
          </div>
          <div
            aria-hidden="true"
            className="mt-3 grid grid-cols-4 gap-1.5 rounded-lg border border-[#4B2458] bg-[#0B0610]/85 p-2.5"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  'h-6 rounded border',
                  idx === 5 || idx === 6
                    ? 'border-[#FFD700]/60 bg-[#A67C00]/30'
                    : 'border-[#4B2458] bg-[#24102D]',
                )}
              />
            ))}
          </div>
          <p className="mt-2.5 text-xs text-[#A995B2]">{preview.farmOverviewCaption}</p>
        </div>

        {/* 2. Dust Detection Preview */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#C77DFF] sm:text-sm">
              {preview.dustDetectionTitle}
            </p>
            <Sun className="h-4 w-4 text-[#FF4DE1]" aria-hidden="true" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-[#C77DFF]/40 bg-[#24102D] p-2.5 text-center">
              <p className="font-mono text-[10px] uppercase text-[#C77DFF]">Clean Region</p>
            </div>
            <div className="rounded-lg border border-[#FFD700]/55 bg-[#A67C00]/25 p-2.5 text-center">
              <p className="font-mono text-[10px] uppercase text-[#FFE58A]">Dust Detected</p>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-[#A995B2]">{preview.dustDetectionCaption}</p>
        </div>

        {/* 3. Dust Severity */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <p className="text-xs font-semibold text-[#FF4DE1] sm:text-sm">
            {preview.severityTitle}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {preview.severityLevels.map((level, idx) => (
              <span
                key={level}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[11px]',
                  idx === 0
                    ? 'border-[#C77DFF]/45 bg-[#650078]/25 text-[#FFF8FF]'
                    : idx === 1
                      ? 'border-[#F000D0]/45 bg-[#D000B5]/15 text-[#FF4DE1]'
                      : idx === 2
                        ? 'border-[#FFD700]/45 bg-[#A67C00]/20 text-[#FFE58A]'
                        : 'border-[#FFD700]/65 bg-[#A67C00]/30 text-[#FFD700]',
                )}
              >
                {level}
              </span>
            ))}
          </div>
        </div>

        {/* 4. Efficiency Impact */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <p className="text-xs font-semibold text-[#FFE58A] sm:text-sm">
            {preview.efficiencyTitle}
          </p>
          <div className="mt-2.5 space-y-1.5">
            {preview.efficiencyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-[#D3C5D8]">{metric.label}</span>
                <span className="font-mono text-[11px] text-[#FFD700]">{metric.value}</span>
              </div>
            ))}
          </div>
          <p className="mt-2.5 font-mono text-[10px] leading-relaxed text-[#A995B2]">
            {preview.efficiencyNote}
          </p>
        </div>
      </div>

      {/* 5. Maintenance Notification */}
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#D000B5]/45 bg-[#650078]/20 px-4 py-3">
        <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold text-[#FFE58A]">{preview.notificationTitle}</p>
          <p className="mt-0.5 text-xs text-[#D3C5D8]">{preview.notificationMessage}</p>
        </div>
      </div>
    </div>
  );
}

function TrafficMonitoringFeaturePreview({
  preview,
}: {
  preview: CaseStudyTrafficMonitoringPreview;
}) {
  return (
    <div className="mt-6 rounded-2xl border border-[#4B2458] bg-[#16091D]/90 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-base font-semibold text-[#FFF8FF] sm:text-lg">{preview.title}</h4>
        <span className="rounded-full border border-[#FFD700]/45 bg-[#A67C00]/20 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#FFE58A]">
          {preview.badge}
        </span>
      </div>
      <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#C77DFF]">
        {preview.subtitle}
      </p>

      {/* Traffic Monitoring Overview Strip */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {preview.overviewStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 px-3 py-2.5"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A995B2]">
              {stat.label}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#FFE58A]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {/* 1. YOLOv11 Heavy Vehicle Detection */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FFE58A] sm:text-sm">
              {preview.detectionTitle}
            </p>
            <Camera className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
          </div>

          {/* Frontend CSS + SVG Simulated Road Camera View */}
          <div
            aria-label="Simulated YOLOv11 heavy vehicle detection camera view"
            className="relative mt-3 h-28 overflow-hidden rounded-lg border border-[#4B2458] bg-[#0B0610]"
          >
            {/* Camera frame tag */}
            <span className="absolute left-2 top-1.5 font-mono text-[9px] uppercase tracking-widest text-[#A995B2]">
              CAM 01 • ROAD VIEW (SAMPLE)
            </span>

            {/* Road lane stripes */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-8 border-t border-[#4B2458] bg-[#16091D]"
            >
              <div className="mx-auto mt-3.5 flex w-4/5 justify-between">
                <span className="h-0.5 w-6 bg-[#4B2458]" />
                <span className="h-0.5 w-6 bg-[#4B2458]" />
                <span className="h-0.5 w-6 bg-[#4B2458]" />
                <span className="h-0.5 w-6 bg-[#4B2458]" />
              </div>
            </div>

            {/* YOLOv11 Bounding Box + Heavy Vehicle SVG */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded border border-dashed border-[#FFD700] bg-[#A67C00]/10 px-3 pb-1 pt-3.5 shadow-[0_0_16px_rgba(255,215,0,0.2)]">
              <span className="absolute -top-2.5 left-1 rounded bg-[#FFD700] px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-[#0B0610]">
                {preview.detectionLabel}
              </span>
              <svg
                viewBox="0 0 110 42"
                className="h-11 w-28"
                fill="none"
                aria-hidden="true"
              >
                {/* Cargo container */}
                <rect
                  x="6"
                  y="7"
                  width="64"
                  height="22"
                  rx="2"
                  fill="#24102D"
                  stroke="#C77DFF"
                  strokeWidth="1.5"
                />
                {/* Cab */}
                <path
                  d="M72 13H92L101 21V29H72V13Z"
                  fill="#31003F"
                  stroke="#FFD700"
                  strokeWidth="1.5"
                />
                <path d="M77 16H89L95 21H77V16Z" fill="#FF4DE1" fillOpacity="0.35" />
                {/* Wheels */}
                <circle cx="22" cy="33" r="5" fill="#0B0610" stroke="#D3C5D8" strokeWidth="1.5" />
                <circle cx="54" cy="33" r="5" fill="#0B0610" stroke="#D3C5D8" strokeWidth="1.5" />
                <circle cx="88" cy="33" r="5" fill="#0B0610" stroke="#D3C5D8" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="text-[#A995B2]">Sample Confidence</span>
            <span className="font-mono text-[11px] text-[#FFD700]">
              {preview.detectionConfidenceSample}
            </span>
          </div>
        </div>

        {/* 2. ANPR Number Plate Detection */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#C77DFF] sm:text-sm">
              {preview.anprTitle}
            </p>
            <ScanLine className="h-4 w-4 text-[#FF4DE1]" aria-hidden="true" />
          </div>

          <div className="mt-3 rounded-lg border border-[#4B2458] bg-[#0B0610] p-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#A995B2]">
              CAM 02 • ANPR PLATE CAPTURE (SAMPLE)
            </p>
            <div className="mt-2.5 flex items-center justify-center rounded-md border-2 border-[#FFD700]/55 bg-[#16091D] px-3 py-2">
              <span className="font-mono text-base font-bold tracking-[0.22em] text-[#FFE58A]">
                {preview.samplePlateNumber}
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A995B2]">Recognition Status</span>
              <span className="font-mono text-[11px] text-[#C77DFF]">{preview.anprStatus}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A995B2]">Captured Category</span>
              <span className="font-mono text-[11px] text-[#FFD700]">
                {preview.anprVehicleCategory}
              </span>
            </div>
          </div>
        </div>

        {/* 3. Restricted Entry Time Validation */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FF4DE1] sm:text-sm">
              {preview.restrictionTitle}
            </p>
            <Clock className="h-4 w-4 text-[#F000D0]" aria-hidden="true" />
          </div>

          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A995B2]">Restricted Window</span>
              <span className="font-mono text-[11px] text-[#FFF8FF]">
                {preview.configuredWindow}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A995B2]">Sample Time</span>
              <span className="font-mono text-[11px] text-[#FFD700]">
                {preview.sampleCurrentTime}
              </span>
            </div>
          </div>

          {/* Time-status bar */}
          <div className="mt-3 rounded-lg border border-[#4B2458] bg-[#0B0610]/85 p-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-[#A995B2]">
              <span>08:00 AM</span>
              <span className="text-[#FFD700]">09:15 AM</span>
              <span>10:00 AM</span>
            </div>
            <div className="relative mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#24102D]">
              <div className="h-full w-full bg-gradient-to-r from-[#650078] via-[#F000D0] to-[#FFD700]" />
            </div>
            <div className="mt-2.5 flex items-center gap-2 font-mono text-[10px]">
              <span
                className={cn(
                  'rounded border px-2 py-0.5 font-semibold',
                  preview.entryStatus === 'RESTRICTED'
                    ? 'border-[#F000D0]/65 bg-[#D000B5]/20 text-[#FF4DE1]'
                    : 'border-[#4B2458] text-[#A995B2]',
                )}
              >
                RESTRICTED
              </span>
              <span
                className={cn(
                  'rounded border px-2 py-0.5',
                  preview.entryStatus === 'ALLOWED'
                    ? 'border-[#FFD700]/60 bg-[#A67C00]/20 text-[#FFE58A]'
                    : 'border-[#4B2458] text-[#A995B2]',
                )}
              >
                ALLOWED
              </span>
            </div>
          </div>
        </div>

        {/* 4. Automated Fine Generation */}
        <div className="rounded-xl border border-[#4B2458]/80 bg-[#190D22]/85 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FFE58A] sm:text-sm">
              {preview.fineTitle}
            </p>
            <FileCheck2 className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
          </div>

          <div className="mt-2.5 space-y-1.5 text-xs">
            {preview.violationRecord.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <span className="text-[#A995B2]">{row.label}</span>
                <span className="font-mono text-[11px] text-[#FFF8FF]">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#4B2458]/70 pt-2.5 text-xs">
            <span className="font-medium text-[#C77DFF]">{preview.manualFineLabel}</span>
            <span className="rounded border border-[#D000B5]/45 bg-[#D000B5]/15 px-2 py-0.5 font-mono text-[10px] text-[#FF4DE1]">
              {preview.manualFineStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Notification Panel */}
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#D000B5]/45 bg-[#650078]/20 px-4 py-3">
        <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD700]" aria-hidden="true" />
        <div>
          <p className="text-xs font-semibold text-[#FFE58A]">{preview.notificationTitle}</p>
          <p className="mt-0.5 text-xs text-[#D3C5D8]">{preview.notificationMessage}</p>
        </div>
      </div>
    </div>
  );
}

export function ProjectsWorldSection({
  projects,
  onProjectChange,
}: ProjectsWorldSectionProps) {
  const reducedMotion = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = projects.length > 0 ? Math.min(activeIndex, projects.length - 1) : 0;
  const activeProject = projects[safeIndex] ?? null;

  if (!activeProject) {
    return (
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="snap-section relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="border-t border-slate-800/80 py-12 text-center">
          <h2 id="projects-heading" className="text-2xl font-bold text-white">
            Projects
          </h2>
          <p className="mt-2 text-sm text-slate-400">No projects published yet.</p>
        </div>
      </section>
    );
  }

  const cs = activeProject.caseStudy;
  const shortDescription = cleanText(cs?.shortDescription);

  const problemHeading = cleanText(cs?.problemHeading);
  const problemParagraphs =
    cleanList(cs?.problemParagraphs).length > 0
      ? cleanList(cs?.problemParagraphs)
      : [cleanText(cs?.problemStatement), cleanText(cs?.problemImportance)].filter(
          (item): item is string => item !== null,
        );
  const problemChallengesTitle = cleanText(cs?.problemChallengesTitle);
  const problemChallenges = cleanList(cs?.problemChallenges);
  const dustComparisonLevels = cs?.dustComparisonLevels ?? [];

  const whatIBuiltHeading = cleanText(cs?.whatIBuiltHeading);
  const whatIBuiltParagraphs =
    cleanList(cs?.whatIBuiltParagraphs).length > 0
      ? cleanList(cs?.whatIBuiltParagraphs)
      : [cleanText(cs?.whatIBuilt)].filter((item): item is string => item !== null);
  const implementationGroupsTitle = cleanText(cs?.implementationGroupsTitle);
  const implementationGroups = cs?.implementationGroups ?? [];
  const legacyFeatures = cleanList(cs?.featuresAndImplementation);

  const solutionHeading = cleanText(cs?.solutionHeading);
  const solutionParagraphs =
    cleanList(cs?.solutionParagraphs).length > 0
      ? cleanList(cs?.solutionParagraphs)
      : [cleanText(cs?.solutionOverview)].filter((item): item is string => item !== null);
  const workflowSteps = cs?.workflowSteps ?? [];
  const expectedBenefitsTitle = cleanText(cs?.expectedBenefitsTitle);
  const expectedBenefits = cleanList(cs?.expectedBenefits);
  const workflowOutcome = cleanText(cs?.workflowAndOutcome);
  const chatbotPreview = cs?.chatbotPreview;
  const solarMonitoringPreview = cs?.solarMonitoringPreview;
  const trafficMonitoringPreview = cs?.trafficMonitoringPreview;

  const archHeading = cleanText(cs?.architectureHeading);
  const archSummary = cleanText(cs?.architectureSummary);
  const archDiagramUrl = cleanText(cs?.architectureDiagramUrl);
  const archStages = cleanList(cs?.architectureStages);
  const archNodes = cs?.architectureNodes ?? [];

  const handleSelectProject = (idx: number, projectId: string) => {
    setActiveIndex(idx);
    onProjectChange?.(projectId);

    const sectionEl = document.getElementById('projects');
    if (sectionEl) {
      sectionEl.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="snap-section relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN — Sticky Minimal Project Navigation */}
        <aside className="pt-24 pb-4 lg:sticky lg:top-0 lg:col-span-4 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFD700]">
            05 // Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#FFF8FF] sm:text-3xl"
          >
            Selected <span className="text-gradient-universe">Case Studies</span>
          </h2>

          {/* Mobile Compact Selector */}
          <div
            role="tablist"
            aria-label="Project selector"
            className="mt-5 flex flex-col gap-2 lg:hidden"
          >
            {projects.map((project, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={project.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectProject(idx, project.id)}
                  className={cn(
                    'w-full cursor-pointer border-l-2 py-2 pl-3.5 text-left text-sm font-medium transition-colors',
                    isSelected
                      ? 'border-[#FFD700] text-[#FFF8FF]'
                      : 'border-[#4B2458] text-[#A995B2] hover:border-[#F000D0] hover:text-[#FFE58A]',
                  )}
                >
                  {project.title}
                </button>
              );
            })}
          </div>

          {/* Desktop Sticky Navigation */}
          <nav
            role="tablist"
            aria-label="Project navigation"
            className="mt-8 hidden space-y-2 lg:block"
          >
            {projects.map((project, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={project.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectProject(idx, project.id)}
                  className={cn(
                    'block w-full cursor-pointer border-l-2 py-3 pl-4 text-left text-sm font-medium leading-snug transition-all sm:text-base',
                    isSelected
                      ? 'border-[#FFD700] bg-[#D000B5]/10 text-[#FFF8FF]'
                      : 'border-[#4B2458] text-[#A995B2] hover:border-[#F000D0]/65 hover:text-[#FFE58A]',
                  )}
                >
                  {project.title}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* RIGHT COLUMN — Main-Page Scroll-Driven Sequential Stages (No Nested Scroll) */}
        <div key={activeProject.id} className="lg:col-span-8">
          {/* 01 — Problem Statement */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex min-h-[55svh] flex-col justify-center pt-4 pb-16 lg:min-h-[100svh] lg:py-24"
          >
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold tracking-tight text-[#FFF8FF] sm:text-3xl">
                {activeProject.title}
              </h3>

              {shortDescription ? (
                <p className="mt-3 text-sm leading-relaxed text-[#C77DFF] sm:text-base">
                  {shortDescription}
                </p>
              ) : null}

              <div className="mt-8 border-t border-[#4B2458]/70 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FFD700]">
                  01 — Problem Statement
                </p>
                {problemHeading ? (
                  <h4 className="mt-2 text-lg font-semibold text-[#FFF8FF] sm:text-xl">
                    {problemHeading}
                  </h4>
                ) : null}
                <div
                  aria-hidden="true"
                  className="mt-3 h-px w-24 bg-gradient-to-r from-[#FFD700]/80 via-[#F000D0]/45 to-transparent"
                />

                {problemParagraphs.length > 0 ||
                problemChallenges.length > 0 ||
                dustComparisonLevels.length > 0 ? (
                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#D3C5D8] sm:text-base sm:leading-7">
                    {problemParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {problemChallenges.length > 0 ? (
                      <div className="pt-2">
                        {problemChallengesTitle ? (
                          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#FFE58A]">
                            {problemChallengesTitle}
                          </p>
                        ) : null}
                        <ul className="grid gap-2.5 sm:grid-cols-2">
                          {problemChallenges.map((challenge) => (
                            <li
                              key={challenge}
                              className="flex items-start gap-2.5 rounded-xl border border-[#4B2458]/80 bg-[#190D22]/75 px-3.5 py-2.5 text-xs text-[#FFF8FF] sm:text-sm"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD700]" />
                              <span>{challenge}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {dustComparisonLevels.length > 0 ? (
                      <DustComparisonGrid levels={dustComparisonLevels} />
                    ) : null}
                  </div>
                ) : (
                  <div className="mt-6 min-h-[8rem]" />
                )}
              </div>
            </div>
          </motion.article>

          {/* 02 — What I Built */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex min-h-[75svh] snap-start flex-col justify-center py-16 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF4DE1]">
                02 — What I Built
              </p>
              {whatIBuiltHeading ? (
                <h4 className="mt-2 text-lg font-semibold text-[#FFF8FF] sm:text-xl">
                  {whatIBuiltHeading}
                </h4>
              ) : null}
              <div
                aria-hidden="true"
                className="mt-3 h-px w-24 bg-gradient-to-r from-[#F000D0]/80 via-[#650078]/45 to-transparent"
              />

              {whatIBuiltParagraphs.length > 0 ||
              implementationGroups.length > 0 ||
              legacyFeatures.length > 0 ? (
                <div className="mt-5 space-y-6">
                  {whatIBuiltParagraphs.length > 0 ? (
                    <div className="space-y-3 text-sm leading-relaxed text-[#D3C5D8] sm:text-base sm:leading-7">
                      {whatIBuiltParagraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {implementationGroups.length > 0 ? (
                    <div className="space-y-3">
                      {implementationGroupsTitle ? (
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFE58A]">
                          {implementationGroupsTitle}
                        </p>
                      ) : null}
                      <div className="grid gap-4 sm:grid-cols-2">
                        {implementationGroups.map((group, groupIdx) => (
                          <div
                            key={group.title}
                            className={cn(
                              'rounded-xl border border-[#4B2458]/80 bg-[#190D22]/80 p-4 backdrop-blur-sm',
                              implementationGroups.length % 2 === 1 &&
                                groupIdx === implementationGroups.length - 1
                                ? 'sm:col-span-2'
                                : undefined,
                            )}
                          >
                            <h5 className="text-sm font-semibold text-[#FFE58A]">
                              {group.title}
                            </h5>
                            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#D3C5D8] sm:text-sm">
                              {group.items.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F000D0]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {legacyFeatures.length > 0 ? (
                    <ul className="space-y-2 text-sm text-[#D3C5D8]">
                      {legacyFeatures.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD700]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : (
                <div className="mt-6 min-h-[10rem]" />
              )}
            </div>
          </motion.article>

          {/* 03 — Solution */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex min-h-[75svh] snap-start flex-col justify-center py-16 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C77DFF]">
                03 — Solution
              </p>
              {solutionHeading ? (
                <h4 className="mt-2 text-lg font-semibold text-[#FFF8FF] sm:text-xl">
                  {solutionHeading}
                </h4>
              ) : null}
              <div
                aria-hidden="true"
                className="mt-3 h-px w-24 bg-gradient-to-r from-[#C77DFF]/80 via-[#F000D0]/45 to-transparent"
              />

              {solutionParagraphs.length > 0 ||
              workflowSteps.length > 0 ||
              expectedBenefits.length > 0 ||
              workflowOutcome ||
              chatbotPreview ||
              solarMonitoringPreview ||
              trafficMonitoringPreview ? (
                <div className="mt-5 space-y-6">
                  {solutionParagraphs.length > 0 ? (
                    <div className="space-y-3 text-sm leading-relaxed text-[#D3C5D8] sm:text-base sm:leading-7">
                      {solutionParagraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null}

                  {workflowSteps.length > 0 ? (
                    <div className="space-y-3">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FFE58A]">
                        System Workflow
                      </p>
                      <div className="space-y-2.5">
                        {workflowSteps.map((step) => (
                          <div
                            key={step.step}
                            className="border-l-2 border-[#D000B5]/65 bg-[#190D22]/65 py-2.5 pl-4 pr-3"
                          >
                            <p className="text-xs font-semibold text-[#FFE58A] sm:text-sm">
                              {step.step}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#D3C5D8] sm:text-sm">
                              {step.description}
                            </p>
                            {step.highlights && step.highlights.length > 0 ? (
                              <ul className="mt-2 space-y-1 text-xs text-[#D3C5D8] sm:text-sm">
                                {step.highlights.map((bullet) => (
                                  <li key={bullet} className="flex items-start gap-2">
                                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FFD700]" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                            {step.note ? (
                              <p className="mt-2 font-mono text-[11px] text-[#A995B2]">
                                {step.note}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {expectedBenefits.length > 0 ? (
                    <div>
                      {expectedBenefitsTitle ? (
                        <p className="mb-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#FFD700]">
                          {expectedBenefitsTitle}
                        </p>
                      ) : null}
                      <ul className="grid gap-2 text-sm text-[#D3C5D8] sm:grid-cols-2">
                        {expectedBenefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F000D0]" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {workflowOutcome ? (
                    <p className="text-sm leading-relaxed text-[#D3C5D8] sm:text-base">
                      {workflowOutcome}
                    </p>
                  ) : null}

                  {chatbotPreview ? (
                    <ChatbotFeaturePreview preview={chatbotPreview} />
                  ) : null}

                  {solarMonitoringPreview ? (
                    <SolarMonitoringFeaturePreview preview={solarMonitoringPreview} />
                  ) : null}

                  {trafficMonitoringPreview ? (
                    <TrafficMonitoringFeaturePreview preview={trafficMonitoringPreview} />
                  ) : null}
                </div>
              ) : (
                <div className="mt-6 min-h-[10rem]" />
              )}
            </div>
          </motion.article>

          {/* 04 — System Architecture */}
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex min-h-[75svh] snap-start flex-col justify-center py-16 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FFD700]">
                04 — System Architecture
              </p>
              {archHeading ? (
                <h4 className="mt-2 text-lg font-semibold text-[#FFF8FF] sm:text-xl">
                  {archHeading}
                </h4>
              ) : null}
              <div
                aria-hidden="true"
                className="mt-3 h-px w-24 bg-gradient-to-r from-[#FFD700]/80 via-[#D000B5]/45 to-transparent"
              />

              {archNodes.length > 0 || archDiagramUrl || archStages.length > 0 || archSummary ? (
                <div className="mt-6 space-y-5">
                  {archNodes.length > 0 ? (
                    <div className="rounded-2xl border border-[#4B2458] bg-[#16091D]/85 p-4 sm:p-6">
                      <ArchitectureFlowDiagram nodes={archNodes} />
                    </div>
                  ) : null}

                  {archDiagramUrl ? (
                    <div className="overflow-hidden rounded-xl border border-[#4B2458] bg-[#16091D]/80">
                      <img
                        src={archDiagramUrl}
                        alt={`${activeProject.title} architecture diagram`}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                        className="max-h-72 w-full object-contain"
                      />
                    </div>
                  ) : null}

                  {archStages.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#FFF8FF]">
                      {archStages.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          <span className="border-b border-[#FFD700]/45 pb-0.5">{item}</span>
                          {idx < archStages.length - 1 ? (
                            <span className="text-[#FFD700]">&rarr;</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {archSummary ? (
                    <p className="text-sm leading-relaxed text-[#D3C5D8] sm:text-base">
                      {archSummary}
                    </p>
                  ) : null}
                </div>
              ) : (
                <div className="mt-6 min-h-[10rem]" />
              )}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
