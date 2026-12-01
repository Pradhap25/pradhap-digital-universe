import { motion } from 'framer-motion';
import { Award, ExternalLink, Medal, Trophy } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { AchievementItem } from '@/types/portfolio';

interface ExcellenceHallSectionProps {
  achievements: AchievementItem[];
  onAchievementFocus?: (achievementId: string) => void;
}

function isFeaturedMedalAchievement(item: AchievementItem): boolean {
  return (
    item.badgeType === 'medal' ||
    item.id === 'ach-silambam-national' ||
    item.title.toLowerCase().includes('gold medal')
  );
}

function AwardEmblem({ badgeType }: { badgeType: AchievementItem['badgeType'] }) {
  if (badgeType === 'medal') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/45 bg-amber-500/15 text-amber-300">
        <Medal className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }
  if (badgeType === 'trophy') {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/12 text-cyan-300">
        <Trophy className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/12 text-purple-300">
      <Award className="h-6 w-6" aria-hidden="true" />
    </div>
  );
}

export function ExcellenceHallSection({
  achievements,
  onAchievementFocus,
}: ExcellenceHallSectionProps) {
  const reducedMotion = useReducedMotionPref();

  const featuredIdx = achievements.findIndex(isFeaturedMedalAchievement);
  const featuredAchievement = featuredIdx >= 0 ? achievements[featuredIdx] : null;
  const otherAchievements =
    featuredIdx >= 0
      ? achievements.filter((_, idx) => idx !== featuredIdx)
      : achievements;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="snap-section relative flex flex-col justify-center py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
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
            Recognitions, competitive achievements, innovation awards, and sporting accomplishments.
          </p>
        </div>

        {achievements.length === 0 ? (
          <GlassCard className="py-10 text-center">
            <p className="text-sm text-slate-400">No achievements published yet.</p>
          </GlassCard>
        ) : (
          <div className="space-y-6">
            {/* Featured Achievement – National Gold Medalist */}
            {featuredAchievement ? (
              <motion.article
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                onViewportEnter={() => onAchievementFocus?.(featuredAchievement.id)}
                onMouseEnter={() => onAchievementFocus?.(featuredAchievement.id)}
                onFocus={() => onAchievementFocus?.(featuredAchievement.id)}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              >
                <div className="glass-panel rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/[0.08] via-[#070d1f]/90 to-purple-500/[0.06] p-6 sm:p-8">
                  <div className="grid gap-6 md:grid-cols-12 md:items-center">
                    {/* Medal Visual */}
                    <div className="flex justify-center md:col-span-3">
                      {featuredAchievement.imageUrl ? (
                        <div className="h-36 w-36 overflow-hidden rounded-2xl border border-amber-400/45 bg-slate-950/75 p-1.5">
                          <img
                            src={featuredAchievement.imageUrl}
                            alt={featuredAchievement.title}
                            className="h-full w-full rounded-xl object-cover"
                          />
                        </div>
                      ) : (
                        <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-amber-400/45 bg-gradient-to-br from-amber-400/20 via-yellow-500/10 to-slate-950">
                          <div
                            aria-hidden="true"
                            className="absolute inset-2 rounded-full border border-dashed border-amber-300/45"
                          />
                          <Medal
                            className="h-14 w-14 text-amber-300"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                    </div>

                    {/* Featured Honor Details */}
                    <div className="md:col-span-9">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-amber-200">
                            {featuredAchievement.category}
                          </span>
                          {featuredAchievement.awardLabel ? (
                            <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] text-cyan-200">
                              {featuredAchievement.awardLabel}
                            </span>
                          ) : null}
                        </div>

                        {featuredAchievement.achievedAt ? (
                          <span className="font-mono text-xs text-amber-200">
                            {featuredAchievement.achievedAt}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {featuredAchievement.title}
                      </h3>

                      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                        {featuredAchievement.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-amber-400/20 pt-3 font-mono text-xs text-amber-200/80">
                        <span>{featuredAchievement.issuer}</span>
                        {featuredAchievement.proofUrl ? (
                          <a
                            href={featuredAchievement.proofUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Verification</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ) : null}

            {/* Other Recognitions */}
            {otherAchievements.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {otherAchievements.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    onViewportEnter={() => onAchievementFocus?.(item.id)}
                    onMouseEnter={() => onAchievementFocus?.(item.id)}
                    onFocus={() => onAchievementFocus?.(item.id)}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                    className="h-full"
                  >
                    <GlassCard
                      glowAccent={item.badgeType === 'award' ? 'purple' : 'cyan'}
                      className="flex h-full flex-col justify-between border-amber-400/20 p-6 transition-transform duration-300 hover:-translate-y-0.5 hover:border-amber-400/40"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          {item.imageUrl ? (
                            <div className="h-12 w-12 overflow-hidden rounded-xl border border-amber-400/35 bg-slate-950/75">
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ) : (
                            <AwardEmblem badgeType={item.badgeType} />
                          )}

                          {item.achievedAt ? (
                            <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-200">
                              {item.achievedAt}
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-amber-300/90">
                          {item.category}
                        </p>
                        <h3 className="mt-1.5 text-lg font-bold text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                        <span>{item.issuer}</span>
                        {item.proofUrl ? (
                          <a
                            href={item.proofUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                          >
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Proof</span>
                          </a>
                        ) : null}
                      </div>
                    </GlassCard>
                  </motion.article>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
