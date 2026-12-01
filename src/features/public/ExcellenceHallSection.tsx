import { motion } from 'framer-motion';
import { Award, Cpu, ExternalLink, Medal, Trophy, Users } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { AchievementItem } from '@/types/portfolio';

interface ExcellenceHallSectionProps {
  achievements: AchievementItem[];
  onAchievementFocus?: (achievementId: string) => void;
}

interface AchievementTheme {
  accent: 'gold' | 'purple' | 'cyan';
  borderClass: string;
  bgClass: string;
  railNodeClass: string;
  categoryBadgeClass: string;
  awardBadgeClass: string;
  emblemBoxClass: string;
  eyebrowColorClass: string;
  dividerClass: string;
}

function getAchievementTheme(item: AchievementItem): AchievementTheme {
  const categoryLower = item.category.toLowerCase();
  const titleLower = item.title.toLowerCase();

  if (
    item.badgeType === 'medal' ||
    item.id === 'ach-silambam-national' ||
    titleLower.includes('gold medal')
  ) {
    return {
      accent: 'gold',
      borderClass: 'border-amber-400/45 hover:border-amber-300/65',
      bgClass:
        'bg-gradient-to-br from-amber-500/[0.11] via-[#070d1f]/90 to-purple-500/[0.06]',
      railNodeClass:
        'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.22)]',
      categoryBadgeClass:
        'border-amber-400/45 bg-amber-500/15 text-amber-200',
      awardBadgeClass: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200',
      emblemBoxClass:
        'border-amber-400/45 bg-gradient-to-br from-amber-400/20 via-yellow-500/10 to-slate-950 text-amber-300',
      eyebrowColorClass: 'text-amber-300',
      dividerClass: 'border-amber-400/20',
    };
  }

  if (item.badgeType === 'award' || categoryLower.includes('hackathon')) {
    return {
      accent: 'purple',
      borderClass: 'border-purple-400/35 hover:border-purple-400/60',
      bgClass:
        'bg-gradient-to-br from-purple-500/[0.09] via-[#070d1f]/90 to-cyan-500/[0.06]',
      railNodeClass:
        'border-purple-400/55 bg-purple-500/20 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.2)]',
      categoryBadgeClass:
        'border-purple-400/40 bg-purple-500/15 text-purple-200',
      awardBadgeClass: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200',
      emblemBoxClass:
        'border-purple-400/40 bg-purple-500/15 text-purple-300',
      eyebrowColorClass: 'text-purple-300',
      dividerClass: 'border-purple-400/20',
    };
  }

  if (
    item.badgeType === 'leadership' ||
    categoryLower.includes('leadership')
  ) {
    const isTechnical =
      categoryLower.includes('technical') || titleLower.includes('technical');
    return {
      accent: isTechnical ? 'purple' : 'cyan',
      borderClass: isTechnical
        ? 'border-indigo-400/35 hover:border-cyan-400/55'
        : 'border-blue-400/35 hover:border-cyan-400/55',
      bgClass: isTechnical
        ? 'bg-gradient-to-br from-indigo-500/[0.09] via-[#070d1f]/90 to-cyan-500/[0.06]'
        : 'bg-gradient-to-br from-blue-500/[0.09] via-[#070d1f]/90 to-purple-500/[0.06]',
      railNodeClass: isTechnical
        ? 'border-indigo-400/55 bg-indigo-500/20 text-indigo-200 shadow-[0_0_18px_rgba(129,140,248,0.2)]'
        : 'border-blue-400/55 bg-blue-500/20 text-blue-200 shadow-[0_0_18px_rgba(59,130,246,0.2)]',
      categoryBadgeClass: isTechnical
        ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200'
        : 'border-blue-400/40 bg-blue-500/15 text-blue-200',
      awardBadgeClass: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
      emblemBoxClass: isTechnical
        ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300'
        : 'border-blue-400/40 bg-blue-500/15 text-blue-300',
      eyebrowColorClass: isTechnical ? 'text-indigo-300' : 'text-blue-300',
      dividerClass: 'border-slate-700/70',
    };
  }

  return {
    accent: 'cyan',
    borderClass: 'border-cyan-400/35 hover:border-cyan-400/60',
    bgClass:
      'bg-gradient-to-br from-cyan-500/[0.09] via-[#070d1f]/90 to-blue-500/[0.06]',
    railNodeClass:
      'border-cyan-400/55 bg-cyan-500/20 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.2)]',
    categoryBadgeClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    awardBadgeClass: 'border-blue-400/35 bg-blue-500/12 text-blue-200',
    emblemBoxClass: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
    eyebrowColorClass: 'text-cyan-300',
    dividerClass: 'border-cyan-400/20',
  };
}

function AchievementEmblem({
  item,
  theme,
  featured,
}: {
  item: AchievementItem;
  theme: AchievementTheme;
  featured: boolean;
}) {
  if (item.imageUrl) {
    return (
      <div
        className={`overflow-hidden rounded-2xl border p-1.5 bg-slate-950/75 ${
          featured ? 'h-32 w-32 sm:h-36 sm:w-36' : 'h-20 w-20 sm:h-24 sm:w-24'
        } ${theme.emblemBoxClass}`}
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full rounded-xl object-cover"
        />
      </div>
    );
  }

  const categoryLower = item.category.toLowerCase();
  const titleLower = item.title.toLowerCase();

  let Icon = Award;
  if (theme.accent === 'gold') {
    Icon = Medal;
  } else if (item.badgeType === 'trophy') {
    Icon = Trophy;
  } else if (
    item.badgeType === 'leadership' ||
    categoryLower.includes('leadership')
  ) {
    Icon =
      categoryLower.includes('technical') || titleLower.includes('technical')
        ? Cpu
        : Users;
  }

  if (featured) {
    return (
      <div
        className={`relative flex h-28 w-28 items-center justify-center rounded-full border sm:h-32 sm:w-32 ${theme.emblemBoxClass}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full border border-dashed border-amber-300/45"
        />
        <Icon className="h-12 w-12 sm:h-14 sm:w-14" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`flex h-16 w-16 items-center justify-center rounded-2xl border sm:h-20 sm:w-20 ${theme.emblemBoxClass}`}
    >
      <Icon className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
    </div>
  );
}

export function ExcellenceHallSection({
  achievements,
  onAchievementFocus,
}: ExcellenceHallSectionProps) {
  const reducedMotion = useReducedMotionPref();

  const orderedAchievements = [...achievements].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="snap-section relative py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-amber-300">
            07 // Achievements &amp; Honors
          </p>
          <h2
            id="achievements-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Achievements &amp; <span className="text-gradient-universe">Honors</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Recognitions, competitive achievements, innovation awards, and
            leadership accomplishments.
          </p>
        </div>

        {orderedAchievements.length === 0 ? (
          <GlassCard className="py-10 text-center">
            <p className="text-sm text-slate-400">
              No achievements published yet.
            </p>
          </GlassCard>
        ) : (
          <div className="relative">
            {/* Subtle vertical timeline track for sequential focus on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-5 top-10 hidden w-px bg-gradient-to-b from-amber-400/50 via-purple-400/40 to-cyan-400/40 md:block"
            />

            <ol className="space-y-10 sm:space-y-14">
              {orderedAchievements.map((item, idx) => {
                const sequenceCode = String(idx + 1).padStart(2, '0');
                const theme = getAchievementTheme(item);
                const isFeatured = idx === 0 && theme.accent === 'gold';

                return (
                  <motion.li
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    onViewportEnter={() => onAchievementFocus?.(item.id)}
                    onMouseEnter={() => onAchievementFocus?.(item.id)}
                    onFocus={() => onAchievementFocus?.(item.id)}
                    transition={{ duration: 0.48, ease: 'easeOut' }}
                    className="relative md:pl-16"
                  >
                    {/* Sequential vertical timeline node */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-0 top-8 hidden h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold backdrop-blur-md md:flex ${theme.railNodeClass}`}
                    >
                      {sequenceCode}
                    </div>

                    <article
                      className={`glass-panel group rounded-2xl border p-6 transition-colors duration-300 sm:p-8 lg:p-10 ${theme.borderClass} ${theme.bgClass}`}
                    >
                      <div className="grid gap-6 md:grid-cols-12 md:items-center">
                        {/* Visual Emblem Column */}
                        <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-center">
                          <AchievementEmblem
                            item={item}
                            theme={theme}
                            featured={isFeatured}
                          />

                          <span
                            className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold md:hidden ${theme.railNodeClass}`}
                          >
                            {sequenceCode}
                          </span>
                        </div>

                        {/* Content Column */}
                        <div className="md:col-span-9">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`font-mono text-[11px] uppercase tracking-[0.2em] ${theme.eyebrowColorClass}`}
                              >
                                Honor {sequenceCode}
                              </span>
                              <span
                                className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${theme.categoryBadgeClass}`}
                              >
                                {item.category}
                              </span>
                              {item.awardLabel ? (
                                <span
                                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${theme.awardBadgeClass}`}
                                >
                                  {item.awardLabel}
                                </span>
                              ) : null}
                            </div>

                            {item.achievedAt ? (
                              <span className="rounded-full border border-slate-700/80 bg-slate-900/75 px-3 py-1 font-mono text-xs text-slate-200">
                                {item.achievedAt}
                              </span>
                            ) : null}
                          </div>

                          <h3
                            className={`mt-4 font-bold tracking-tight text-white ${
                              isFeatured
                                ? 'text-2xl sm:text-3xl'
                                : 'text-xl sm:text-2xl'
                            }`}
                          >
                            {item.title}
                          </h3>

                          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                            {item.description}
                          </p>

                          <div
                            className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-3 font-mono text-xs text-slate-300/90 ${theme.dividerClass}`}
                          >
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
                      </div>
                    </article>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
