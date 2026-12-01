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
  key: 'gold' | 'magenta' | 'royal' | 'plum' | 'pinkgold';
  eyebrowClass: string;
  lineClass: string;
  categoryBadgeClass: string;
  recognitionBadgeClass: string;
  stageFrameClass: string;
  emblemCircleClass: string;
  progressBorderClass: string;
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
      eyebrowClass: 'text-[#FFD700]',
      lineClass: 'from-[#FFD700]/85 via-[#FFC000]/45 to-transparent',
      categoryBadgeClass:
        'border-[#FFD700]/50 bg-[#A67C00]/22 text-[#FFE58A]',
      recognitionBadgeClass:
        'border-[#F000D0]/45 bg-[#650078]/40 text-[#FFF8FF]',
      stageFrameClass:
        'border-[#FFD700]/45 bg-gradient-to-br from-[#A67C00]/[0.18] via-[#190D22]/95 to-[#650078]/[0.24] shadow-[0_24px_60px_-24px_rgba(255,215,0,0.3)]',
      emblemCircleClass:
        'border-[#FFD700]/65 bg-gradient-to-br from-[#FFD700]/25 via-[#A67C00]/15 to-[#0B0610] text-[#FFD700]',
      progressBorderClass: 'border-[#FFD700] bg-[#A67C00]/15 text-[#FFF8FF]',
    };
  }

  if (item.badgeType === 'award' || categoryLower.includes('hackathon')) {
    return {
      key: 'magenta',
      eyebrowClass: 'text-[#FF4DE1]',
      lineClass: 'from-[#F000D0]/85 via-[#D000B5]/45 to-transparent',
      categoryBadgeClass:
        'border-[#F000D0]/50 bg-[#D000B5]/18 text-[#FF4DE1]',
      recognitionBadgeClass:
        'border-[#FFD700]/45 bg-[#A67C00]/18 text-[#FFE58A]',
      stageFrameClass:
        'border-[#D000B5]/45 bg-gradient-to-br from-[#650078]/30 via-[#190D22]/95 to-[#D000B5]/15 shadow-[0_24px_60px_-24px_rgba(240,0,208,0.28)]',
      emblemCircleClass:
        'border-[#F000D0]/60 bg-gradient-to-br from-[#D000B5]/25 via-[#650078]/20 to-[#0B0610] text-[#FF4DE1]',
      progressBorderClass: 'border-[#F000D0] bg-[#D000B5]/12 text-[#FFF8FF]',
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
        key: 'plum',
        eyebrowClass: 'text-[#C77DFF]',
        lineClass: 'from-[#C77DFF]/80 via-[#D000B5]/40 to-transparent',
        categoryBadgeClass:
          'border-[#C77DFF]/45 bg-[#650078]/28 text-[#FFF8FF]',
        recognitionBadgeClass:
          'border-[#FFD700]/40 bg-[#A67C00]/15 text-[#FFE58A]',
        stageFrameClass:
          'border-[#4B2458] bg-gradient-to-br from-[#31003F]/55 via-[#190D22]/95 to-[#650078]/25 shadow-[0_24px_60px_-24px_rgba(199,125,255,0.22)]',
        emblemCircleClass:
          'border-[#C77DFF]/55 bg-gradient-to-br from-[#650078]/30 via-[#31003F]/30 to-[#0B0610] text-[#C77DFF]',
        progressBorderClass: 'border-[#C77DFF] bg-[#650078]/20 text-[#FFF8FF]',
      };
    }
    return {
      key: 'pinkgold',
      eyebrowClass: 'text-[#FFE58A]',
      lineClass: 'from-[#D000B5]/75 via-[#FFD700]/45 to-transparent',
      categoryBadgeClass:
        'border-[#4B2458] bg-[#24102D] text-[#D3C5D8]',
      recognitionBadgeClass:
        'border-[#FFD700]/40 bg-[#A67C00]/18 text-[#FFE58A]',
      stageFrameClass:
        'border-[#4B2458] bg-gradient-to-br from-[#24102D]/90 via-[#190D22]/95 to-[#A67C00]/[0.14] shadow-[0_24px_60px_-24px_rgba(208,0,181,0.22)]',
      emblemCircleClass:
        'border-[#FFD700]/45 bg-gradient-to-br from-[#650078]/25 via-[#A67C00]/15 to-[#0B0610] text-[#FFE58A]',
      progressBorderClass: 'border-[#FFD700]/75 bg-[#24102D] text-[#FFF8FF]',
    };
  }

  return {
    key: 'royal',
    eyebrowClass: 'text-[#C77DFF]',
    lineClass: 'from-[#C77DFF]/80 via-[#FFD700]/45 to-transparent',
    categoryBadgeClass: 'border-[#C77DFF]/45 bg-[#650078]/25 text-[#FFF8FF]',
    recognitionBadgeClass:
      'border-[#FFD700]/50 bg-[#A67C00]/20 text-[#FFE58A]',
    stageFrameClass:
      'border-[#D000B5]/40 bg-gradient-to-br from-[#650078]/25 via-[#190D22]/95 to-[#A67C00]/[0.15] shadow-[0_24px_60px_-24px_rgba(199,125,255,0.26)]',
    emblemCircleClass:
      'border-[#FFD700]/50 bg-gradient-to-br from-[#650078]/25 via-[#D000B5]/15 to-[#0B0610] text-[#FFD700]',
    progressBorderClass: 'border-[#C77DFF] bg-[#650078]/20 text-[#FFF8FF]',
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
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFD700]">
              07 // Achievements &amp; Honors
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#FFF8FF] sm:text-4xl"
            >
              Achievements &amp;{' '}
              <span className="text-gradient-gold">Honors</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D3C5D8] sm:text-base">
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
                    'glass-panel royal-angular-card relative overflow-hidden rounded-3xl border p-6',
                    activeTheme.stageFrameClass,
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={activeTheme.eyebrowClass}>
                      {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(totalCount).padStart(2, '0')}
                    </span>
                    <span className="text-[#A995B2]">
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
                                className="absolute inset-2.5 rounded-full border border-dashed border-[#FFD700]/55"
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

                  <div className="border-t border-[#4B2458]/75 pt-3">
                    <p className="text-sm font-semibold text-[#FFF8FF] line-clamp-1">
                      {activeItem.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#A995B2]">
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
                          : 'border-[#4B2458]/70 text-[#A995B2]',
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
              <p className="text-sm text-[#A995B2]">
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
                        'glass-panel royal-angular-card flex items-center gap-4 rounded-2xl border p-4 lg:hidden',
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
                        <p className="truncate font-mono text-xs text-[#D3C5D8]">
                          {item.issuer}
                        </p>
                      </div>
                    </div>

                    {/* Large Editorial Counter + Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={cn(
                          'font-mono text-2xl font-bold tracking-tight sm:text-3xl',
                          isHeroGold
                            ? 'text-gradient-gold'
                            : theme.eyebrowClass,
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
                        <span className="rounded-full border border-[#4B2458] bg-[#190D22]/85 px-3 py-1 font-mono text-[11px] text-[#FFE58A]">
                          {item.achievedAt}
                        </span>
                      ) : null}
                    </div>

                    {/* Title & Signature Gradient Hairline */}
                    <div>
                      <h3
                        id={`ach-title-${item.id}`}
                        className={cn(
                          'font-bold tracking-tight',
                          isHeroGold
                            ? 'text-gradient-gold text-2xl sm:text-4xl'
                            : 'text-2xl text-[#FFF8FF] sm:text-3xl',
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
                    <p className="text-base leading-relaxed text-[#D3C5D8] sm:text-[17px] sm:leading-8">
                      {item.description}
                    </p>

                    {/* Footer Context & Optional Proof Link */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#4B2458]/70 pt-4 font-mono text-xs text-[#A995B2]">
                      <span>{item.issuer}</span>
                      {item.proofUrl ? (
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#FFD700] transition-colors hover:text-[#FFE58A]"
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
