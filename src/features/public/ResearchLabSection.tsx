import { motion } from 'framer-motion';
import { BookOpen, Calendar, Cpu, ExternalLink, FileText, FlaskConical, Radar } from 'lucide-react';
import { cn } from '@/components/ui/cn';
import { GlassCard } from '@/components/ui/GlassCard';
import { TechBadge } from '@/components/ui/TechBadge';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { ResearchItem, ResearchStatus } from '@/types/portfolio';

interface ResearchLabSectionProps {
  research: ResearchItem[];
}

const STATUS_BADGE: Record<ResearchStatus, { label: string; style: string }> = {
  Draft: {
    label: 'Draft',
    style: 'border-slate-600 bg-slate-800 text-slate-200',
  },
  Submitted: {
    label: 'Submitted',
    style: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
  },
  Accepted: {
    label: 'Accepted',
    style: 'border-blue-400/45 bg-blue-500/15 text-blue-200',
  },
  Published: {
    label: 'Published',
    style: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  },
  Conference: {
    label: 'IEEE Conference Research',
    style: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
  },
};

function ResearchVisualPanel({ item }: { item: ResearchItem }) {
  if (item.coverImageUrl) {
    return (
      <div className="overflow-hidden rounded-2xl border border-purple-400/30 bg-slate-950/75">
        <img
          src={item.coverImageUrl}
          alt={item.title}
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-56 w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#070d20]/85 p-5"
    >
      {/* Subtle Vision Detection Corner Reticles */}
      <span className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-cyan-400/60" />
      <span className="absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-purple-400/60" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-purple-400/60" />
      <span className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-cyan-400/60" />

      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5 text-purple-300" />
          Research Focus
        </span>
        {item.publishedDate ? (
          <span className="text-slate-400">{item.publishedDate}</span>
        ) : null}
      </div>

      {/* Stylized Computer Vision Frame Nodes */}
      <div className="my-4 flex flex-col gap-2.5">
        <div className="rounded-xl border border-dashed border-cyan-400/40 bg-cyan-500/[0.06] px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            Domain
          </p>
          <p className="mt-0.5 text-xs font-medium text-white">{item.domain}</p>
        </div>

        {item.techTags.length > 0 ? (
          <div className="grid grid-cols-2 gap-2">
            {item.techTags.slice(0, 4).map((tag, idx) => (
              <div
                key={tag}
                className={cn(
                  'rounded-lg border px-2.5 py-2 font-mono text-[11px] text-slate-200',
                  idx % 2 === 0
                    ? 'border-blue-400/30 bg-blue-500/10'
                    : 'border-purple-400/30 bg-purple-500/10',
                )}
              >
                {tag}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {item.venue ? (
        <p className="border-t border-slate-800/80 pt-2.5 text-center font-mono text-[10px] uppercase tracking-widest text-purple-200/90">
          {item.venue}
        </p>
      ) : null}
    </div>
  );
}

export function ResearchLabSection({ research }: ResearchLabSectionProps) {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="snap-section relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-purple-300">
            06 // Publications &amp; Research Lab
          </p>
          <h2
            id="research-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Publications &amp; <span className="text-gradient-universe">Research Lab</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Research, innovation, and technical contributions in Computer Vision and Intelligent Systems.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-purple-400/30 bg-purple-500/10 px-3.5 py-2 font-mono text-xs text-purple-200">
          <Radar className="h-4 w-4 text-purple-300" aria-hidden="true" />
          <span>{research.length} Publication{research.length === 1 ? '' : 's'}</span>
        </div>
      </div>

      {research.length === 0 ? (
        <GlassCard className="py-10 text-center">
          <p className="text-sm text-slate-400">No research publications published yet.</p>
        </GlassCard>
      ) : (
        <div className="space-y-6">
          {research.map((item, idx) => {
            const statusMeta = STATUS_BADGE[item.status] ?? STATUS_BADGE.Draft;
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
              >
                <GlassCard
                  glowAccent="purple"
                  className="relative overflow-hidden border-purple-400/25 p-6 sm:p-8 lg:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                    {/* Left Editorial Research Narrative */}
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs',
                              statusMeta.style,
                            )}
                          >
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                            {statusMeta.label}
                          </span>
                          {item.venue ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/75 px-3 py-1 font-mono text-xs text-slate-200">
                              <BookOpen className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                              {item.venue}
                            </span>
                          ) : null}
                        </div>

                        {item.publishedDate ? (
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                            {item.publishedDate}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-blue-300">
                        {item.domain}
                        {item.authors ? ` • ${item.authors}` : ''}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                        {item.title}
                      </h3>

                      {item.doi ? (
                        <p className="mt-1.5 font-mono text-xs text-slate-400">
                          DOI: {item.doi}
                        </p>
                      ) : null}

                      <div className="mt-5 border-l-2 border-purple-400/45 pl-4">
                        {item.highlights.length > 0 ? (
                          <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                            {item.highlights.map((bullet) => (
                              <li key={bullet} className="flex items-start gap-2.5">
                                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                            {item.abstract}
                          </p>
                        )}
                      </div>

                      {typeof item.progressPercent === 'number' ? (
                        <div className="mt-5 max-w-md">
                          <div className="mb-1.5 flex justify-between font-mono text-xs text-slate-300">
                            <span>Prototype Progress</span>
                            <span className="text-cyan-300">{item.progressPercent}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                              style={{ width: `${item.progressPercent}%` }}
                            />
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-2">
                          {item.techTags.map((tag) => (
                            <TechBadge key={tag} label={tag} tone="purple" />
                          ))}
                        </div>

                        {(item.paperOrDemoUrl || item.pdfUrl) ? (
                          <div className="flex flex-wrap gap-2">
                            {item.paperOrDemoUrl ? (
                              <a
                                href={item.paperOrDemoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-500/20"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Paper Link</span>
                              </a>
                            ) : null}
                            {item.pdfUrl ? (
                              <a
                                href={item.pdfUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/35 bg-purple-500/10 px-3 py-1.5 font-mono text-xs text-purple-200 hover:bg-purple-500/20"
                              >
                                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>PDF</span>
                              </a>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {/* Right Computer Vision / Research Visual */}
                    <div className="lg:col-span-4">
                      <ResearchVisualPanel item={item} />
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
