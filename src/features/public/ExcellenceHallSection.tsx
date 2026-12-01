import { AnimatePresence, motion } from 'framer-motion';
import { Award, Cpu, ExternalLink, Medal, Trophy, Users } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/components/ui/cn';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { AchievementItem } from '@/types/portfolio';

interface ExcellenceHallSectionProps {
  achievements: AchievementItem[];
  onAchievementFocus?: (achievementId: string) => void;
}

interface AchievementVisualTheme {
  key: 'gold' | 'purple' | 'cyan' | 'indigo' | 'blue';
  eyebrowClass: string;
  lineClass: string;
  categoryBadgeClass: string;
  recognitionBadgeClass: string;
  stageFrameClass: string;
  emblemCircleClass: string;
  progressBorderClass: string;
  progressDotClass: string;
}

function getAchievementTheme(item: AchievementItem): AchievementVisualTheme {
  const categoryLower = item.category.toLowerCase();
  const titleLower = item.title.toLowerCase();

  if (
    item.badgeType === 'medal' ||
    item.id === 'ach-silambam-national' ||
    titleLower.includes('gold medal')
  ) {
    return {
      key: 'gold',
      eyebrowClass: 'text-amber-300',
      lineClass: 'from-amber-400/80 via-yellow-500/40 to-transparent',
      categoryBadgeClass:
        'border-amber-400/45 bg-amber-500/15 text-amber-200',
      recognitionBadgeClass:
        'border-amber-300/50 bg-amber-400/15 text-amber-100',
      stageFrameClass:
        'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.12] via-slate-950/90 to-purple-500/[0.08] shadow-[0_24px_60px_-24px_rgba(251,191,36,0.28)]',
      emblemCircleClass:
        'border-amber-400/55 bg-gradient-to-br from-amber-400/25 via-yellow-500/10 to-slate-950 text-amber-300',
      progressBorderClass: 'border-amber-400 bg-amber-500/10 text-white',
      progressDotClass: 'bg-amber-300',
    };
  }

  if (item.badgeType === 'award' || categoryLower.includes('hackathon')) {
    return {
      key: 'purple',
      eyebrowClass: 'text-purple-300',
      lineClass: 'from-purple-400/80 via-cyan-400/40 to-transparent',
      categoryBadgeClass:
        'border-purple-400/45 bg-purple-500/15 text-purple-200',
      recognitionBadgeClass:
        'border-cyan-400/40 bg-cyan-500/12 text-cyan-200',
      stageFrameClass:
        'border-purple-400/30 bg-gradient-to-br from-purple-500/[0.11] via-slate-950/90 to-cyan-500/[0.08] shadow-[0_24px_60px_-24px_rgba(168,85,247,0.24)]',
      emblemCircleClass:
        'border-purple-400/50 bg-gradient-to-br from-purple-500/20 via-cyan-500/10 to-slate-950 text-purple-300',
      progressBorderClass: 'border-purple-400 bg-purple-500/10 text-white',
      progressDotClass: 'bg-purple-400',
    };
  }

  if (
    item.badgeType === 'leadership' ||
    categoryLower.includes('leadership')
  ) {
    const isTechnical =
      categoryLower.includes('technical') || titleLower.includes('technical');
    if (isTechnical) {
      return {
        key: 'indigo',
        eyebrowClass: 'text-cyan-300',
        lineClass: 'from-indigo-400/80 via-cyan-400/40 to-transparent',
        categoryBadgeClass:
          'border-indigo-400/45 bg-indigo-500/15 text-indigo-200',
        recognitionBadgeClass:
          'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
        stageFrameClass:
          'border-indigo-400/30 bg-gradient-to-br from-indigo-500/[0.11] via-slate-950/90 to-cyan-500/[0.07] shadow-[0_24px_60px_-24px_rgba(99,102,241,0.22)]',
        emblemCircleClass:
          'border-indigo-400/45 bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-slate-950 text-indigo-300',
        progressBorderClass: 'border-indigo-400 bg-indigo-500/10 text-white',
        progressDotClass: 'bg-indigo-400',
      };
    }
    return {
      key: 'blue',
      eyebrowClass: 'text-blue-300',
      lineClass: 'from-blue-400/80 via-purple-400/40 to-transparent',
      categoryBadgeClass:
        'border-blue-400/45 bg-blue-500/15 text-blue-200',
      recognitionBadgeClass:
        'border-purple-400/35 bg-purple-500/10 text-purple-200',
      stageFrameClass:
        'border-blue-400/30 bg-gradient-to-br from-blue-500/[0.11] via-slate-950/90 to-purple-500/[0.07] shadow-[0_24px_60px_-24px_rgba(59,130,246,0.22)]',
      emblemCircleClass:
        'border-blue-400/45 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-slate-950 text-blue-300',
      progressBorderClass: 'border-blue-400 bg-blue-500/10 text-white',
      progressDotClass: 'bg-blue-400',
    };
  }

  return {
    key: 'cyan',
    eyebrowClass: 'text-cyan-300',
    lineClass: 'from-cyan-400/80 via-blue-500/40 to-transparent',
    categoryBadgeClass: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
    recognitionBadgeClass: 'border-blue-400/40 bg-blue-500/12 text-blue-200',
    stageFrameClass:
      'border-cyan-400/30 bg-gradient-to-br from-cyan-500/[0.11] via-slate-950/90 to-blue-500/[0.08] shadow-[0_24px_60px_-24px_rgba(34,211,238,0.24)]',
    emblemCircleClass:
      'border-cyan-400/50 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-slate-950 text-cyan-300',
    progressBorderClass: 'border-cyan-400 bg-cyan-500/10 text-white',
    progressDotClass: 'bg-cyan-400',
  };
}

function getEmblemIcon(item: AchievementItem, theme: AchievementVisualTheme) {
  const categoryLower = item.category.toLowerCase();
  const titleLower = item.title.toLowerCase();

  if (theme.key === 'gold') return Medal;
  if (item.badgeType === 'trophy') return Trophy;
  if (
    item.badgeType === 'leadership' ||
    categoryLower.includes('leadership')
  ) {
    return categoryLower.includes('technical') ||
      titleLower.includes('technical')
      ? Cpu
      : Users;
  }
  return Award;
}

export function ExcellenceHallSection({
  achievements,
  onAchievementFocus,
}: ExcellenceHallSectionProps) {
  const reducedMotion = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);

  const orderedAchievements = [...achievements].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
  const totalCount = orderedAchievements.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, totalCount - 1));
  const activeItem = orderedAchievements[safeIndex] ?? null;
  const activeTheme = activeItem ? getAchievementTheme(activeItem) : null;

  const handleStageEnter = (idx: number, achievementId: string) => {
    setActiveIndex(idx);
    onAchievementFocus?.(achievementId);
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="snap-section relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-14">
        {/* LEFT COLUMN — Sticky Visual Recognition Showcase & Scroll Progress */}
        <aside className="pt-24 pb-4 lg:sticky lg:top-0 lg:col-span-5 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-amber-300">
              07 // Achievements &amp; Honors
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Achievements &amp;{' '}
              <span className="text-gradient-universe">Honors</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              Recognitions, competitive achievements, innovation awards, and
              leadership accomplishments.
            </p>
          </div>

          {activeItem && activeTheme ? (
            <div className="mt-6 hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className={cn(
                    'glass-panel relative overflow-hidden rounded-3xl border p-6',
                    activeTheme.stageFrameClass,
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={activeTheme.eyebrowClass}>
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(totalCount).padStart(2, '0')}
                    </span>
                    <span className="text-slate-400">
                      {activeItem.achievedAt ?? activeItem.category}
                    </span>
                  </div>

                  <div className="my-6 flex items-center justify-center">
                    {activeItem.imageUrl ? (
                      <div
                        className={cn(
                          'h-36 w-36 overflow-hidden rounded-2xl border p-1.5',
                          activeTheme.emblemCircleClass,
                        )}
                      >
                        <img
                          src={activeItem.imageUrl}
                          alt={activeItem.title}
                          className="h-full w-full rounded-xl object-cover"
                        />
                      </div>
                    ) : (
                      (() => {
                        const ActiveIcon = getEmblemIcon(
                          activeItem,
                          activeTheme,
                        );
                        const isHeroGold = activeTheme.key === 'gold';
                        return (
                          <div
                            className={cn(
                              'relative flex items-center justify-center rounded-full border',
                              isHeroGold ? 'h-36 w-36' : 'h-28 w-28',
                              activeTheme.emblemCircleClass,
                            )}
                          >
                            {isHeroGold ? (
                              <div
                                aria-hidden="true"
                                className="absolute inset-2.5 rounded-full border border-dashed border-amber-300/50"
                              />
                            ) : null}
                            <ActiveIcon
                              className={isHeroGold ? 'h-16 w-16' : 'h-12 w-12'}
                              aria-hidden="true"
                            />
                          </div>
                        );
                      })()
                    )}
                  </div>

                  <div className="border-t border-slate-800/80 pt-3">
                    <p className="text-sm font-semibold text-white line-clamp-1">
                      {activeItem.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">
                      {activeItem.issuer}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Informational Scroll Sequence Progress */}
              <div
                aria-label="Achievement sequence progress"
                className="mt-5 space-y-1.5"
              >
                {orderedAchievements.map((entry, idx) => {
                  const isActive = idx === safeIndex;
                  const entryTheme = getAchievementTheme(entry);
                  return (
                    <div
                      key={entry.id}
                      className={cn(
                        'flex items-center justify-between border-l-2 py-1.5 pl-3 pr-2 text-xs transition-colors duration-200',
                        isActive
                          ? entryTheme.progressBorderClass
                          : 'border-slate-800 text-slate-500',
                      )}
                    >
                      <span className="truncate font-medium">
                        {String(idx + 1).padStart(2, '0')} &mdash; {entry.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </aside>

        {/* RIGHT COLUMN — Main-Page Scroll-Driven Sequential Achievement Stages */}
        <div className="lg:col-span-7">
          {totalCount === 0 ? (
            <div className="flex min-h-[50svh] items-center">
              <p className="text-sm text-slate-400">
                No achievements published yet.
              </p>
            </div>
          ) : (
            orderedAchievements.map((item, idx) => {
              const theme = getAchievementTheme(item);
              const Icon = getEmblemIcon(item, theme);
              const sequenceCode = String(idx + 1).padStart(2, '0');
              const totalCode = String(totalCount).padStart(2, '0');
              const isHeroGold = idx === 0 && theme.key === 'gold';

              return (
                <motion.article
                  key={item.id}
                  aria-labelledby={`ach-title-${item.id}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  onViewportEnter={() => handleStageEnter(idx, item.id)}
                  onMouseEnter={() => handleStageEnter(idx, item.id)}
                  onFocus={() => handleStageEnter(idx, item.id)}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={cn(
                    'flex flex-col justify-center',
                    idx === 0
                      ? 'min-h-[50svh] pb-20 pt-4 lg:min-h-[100svh] lg:py-24'
                      : 'min-h-[75svh] snap-start py-20 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24',
                  )}
                >
                  <div className="max-w-2xl space-y-5">
                    {/* Mobile / Tablet Visual Emblem Stage */}
                    <div
                      className={cn(
                        'glass-panel flex items-center gap-4 rounded-2xl border p-4 lg:hidden',
                        theme.stageFrameClass,
                      )}
                    >
                      {item.imageUrl ? (
                        <div
                          className={cn(
                            'h-16 w-16 shrink-0 overflow-hidden rounded-xl border p-0.5',
                            theme.emblemCircleClass,
                          )}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full rounded-lg object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          className={cn(
                            'flex h-14 w-14 shrink-0 items-center justify-center rounded-full border',
                            theme.emblemCircleClass,
                          )}
                        >
                          <Icon className="h-7 w-7" aria-hidden="true" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p
                          className={cn(
                            'font-mono text-xs font-semibold',
                            theme.eyebrowClass,
                          )}
                        >
                          {sequenceCode} / {totalCode}
                        </p>
                        <p className="truncate font-mono text-xs text-slate-300">
                          {item.issuer}
                        </p>
                      </div>
                    </div>

                    {/* Large Editorial Counter + Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={cn(
                          'font-mono text-2xl font-bold tracking-tight sm:text-3xl',
                          theme.eyebrowClass,
                        )}
                      >
                        {sequenceCode}
                      </span>

                      <span
                        className={cn(
                          'rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider',
                          theme.categoryBadgeClass,
                        )}
                      >
                        {item.category}
                      </span>

                      {item.awardLabel ? (
                        <span
                          className={cn(
                            'rounded-full border px-3 py-1 font-mono text-[11px]',
                            theme.recognitionBadgeClass,
                          )}
                        >
                          {item.awardLabel}
                        </span>
                      ) : null}

                      {item.achievedAt ? (
                        <span className="rounded-full border border-slate-700/80 bg-slate-900/75 px-3 py-1 font-mono text-[11px] text-slate-200">
                          {item.achievedAt}
                        </span>
                      ) : null}
                    </div>

                    {/* Title & Signature Gradient Hairline */}
                    <div>
                      <h3
                        id={`ach-title-${item.id}`}
                        className={cn(
                          'font-bold tracking-tight text-white',
                          isHeroGold
                            ? 'text-2xl sm:text-4xl'
                            : 'text-2xl sm:text-3xl',
                        )}
                      >
                        {item.title}
                      </h3>
                      <div
                        aria-hidden="true"
                        className={cn(
                          'mt-4 h-px w-24 bg-gradient-to-r',
                          theme.lineClass,
                        )}
                      />
                    </div>

                    {/* Narrative Description */}
                    <p className="text-base leading-relaxed text-slate-200 sm:text-[17px] sm:leading-8">
                      {item.description}
                    </p>

                    {/* Footer Context & Optional Proof Link */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-400">
                      <span>{item.issuer}</span>
                      {item.proofUrl ? (
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-cyan-300 transition-colors hover:text-cyan-200"
                        >
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Verification</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
