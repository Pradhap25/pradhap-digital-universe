import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { TechBadge } from '@/components/ui/TechBadge';
import type { ExperienceCompanyKey } from '@/features/three/types';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { ExperienceItem } from '@/types/portfolio';

interface ExperienceJourneySectionProps {
  experiences: ExperienceItem[];
  onCompanyInView?: (company: ExperienceCompanyKey) => void;
}

export function ExperienceJourneySection({
  experiences,
  onCompanyInView,
}: ExperienceJourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.4'],
  });

  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="experience-heading"
      className="snap-section relative mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFD700]">
          04 // Career Journey
        </p>
        <h2
          id="experience-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-[#FFF8FF] sm:text-4xl"
        >
          Career <span className="text-gradient-universe">Journey</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#D3C5D8] sm:text-base">
          My professional journey across technology, data analytics, artificial
          intelligence, and engineering.
        </p>
      </div>

      <div className="relative pl-6 sm:pl-10">
        {/* Base Track Line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 w-px bg-[#4B2458] sm:left-4"
        />

        {/* Scroll-linked Glowing Royal Magenta-Gold Beam */}
        <motion.div
          aria-hidden="true"
          style={
            reducedMotion
              ? undefined
              : { scaleY: beamScaleY, transformOrigin: 'top' }
          }
          className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#FFD700] via-[#D000B5] to-[#650078] shadow-[0_0_16px_rgba(240,0,208,0.65)] sm:left-4"
        />

        <div className="space-y-6">
          {experiences.map((exp, index) => {
            const companyKey: ExperienceCompanyKey = exp.company
              .toLowerCase()
              .includes('livanova')
              ? 'livanova'
              : 'sap';

            return (
              <motion.article
                key={exp.id}
                initial={reducedMotion ? undefined : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.45 }}
                onViewportEnter={() => onCompanyInView?.(companyKey)}
                onMouseEnter={() => onCompanyInView?.(companyKey)}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: 'easeOut',
                }}
                className="relative"
              >
                {/* Timeline Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-[#FFD700] bg-[#0B0610] shadow-[0_0_14px_rgba(255,215,0,0.75)] sm:-left-[31px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F000D0]" />
                </span>

                <GlassCard
                  glowAccent={
                    index === 0 ? 'gold' : index === 1 ? 'magenta' : 'purple'
                  }
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#4B2458]/70 pb-4 md:flex-row md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        {exp.logoUrl ? (
                          <span
                            className={
                              companyKey === 'livanova'
                                ? 'inline-flex h-8 items-center rounded-lg bg-[#FFF8FF]/95 px-2.5 py-1 shadow-sm'
                                : 'inline-flex h-8 items-center rounded-lg bg-[#16091D] px-2.5 py-1 border border-[#4B2458]'
                            }
                          >
                            <img
                              src={exp.logoUrl}
                              alt={`${exp.company} logo`}
                              className="h-5 w-auto object-contain"
                            />
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#4B2458] bg-[#24102D] px-2.5 py-1 font-mono text-xs font-semibold text-[#FFF8FF]">
                            <Briefcase className="h-3.5 w-3.5 text-[#FFD700]" aria-hidden="true" />
                            {exp.company}
                          </span>
                        )}
                        <span className="rounded-full border border-[#A67C00]/55 bg-[#A67C00]/20 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#FFE58A]">
                          {exp.employmentType}
                          {exp.statusLabel ? ` • ${exp.statusLabel}` : ''}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-bold text-[#FFF8FF]">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-3 font-mono text-xs text-[#D3C5D8]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#4B2458] bg-[#16091D]/85 px-3 py-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#FFD700]" aria-hidden="true" />
                        {exp.startDate === exp.endDate
                          ? exp.startDate
                          : `${exp.startDate} – ${exp.endDate}`}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#4B2458] bg-[#16091D]/85 px-3 py-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#F000D0]" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D3C5D8]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFD700]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <TechBadge key={tech} label={tech} tone="slate" />
                    ))}
                  </div>
                </GlassCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
