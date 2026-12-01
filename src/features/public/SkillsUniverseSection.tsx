import { motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Server,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { cn } from '@/components/ui/cn';
import { GlassCard } from '@/components/ui/GlassCard';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { SkillCategory, SkillItem } from '@/types/portfolio';

interface SkillsUniverseSectionProps {
  skills: SkillItem[];
  onSkillFocusChange?: (
    category: 'All' | SkillCategory,
    skillId: string | null,
  ) => void;
}

interface SkillCategoryConfig {
  code: string;
  key: SkillCategory;
  displayTitle: string;
  eyebrowTitle: string;
  description: string;
  accent: 'cyan' | 'purple' | 'blue';
  icon: typeof Code2;
}

const ORDERED_CATEGORIES: readonly SkillCategoryConfig[] = [
  {
    code: '01',
    key: 'Programming',
    displayTitle: 'Programming',
    eyebrowTitle: 'PROGRAMMING',
    description:
      'Core programming and database querying languages for ML pipelines, analytics, and backend workflows.',
    accent: 'cyan',
    icon: Code2,
  },
  {
    code: '02',
    key: 'AI / Machine Learning',
    displayTitle: 'AI / Machine Learning',
    eyebrowTitle: 'AI & MACHINE LEARNING',
    description:
      'Classical machine learning, deep learning architectures, and computer vision models for detection and classification.',
    accent: 'purple',
    icon: BrainCircuit,
  },
  {
    code: '03',
    key: 'Generative AI / LLM / RAG',
    displayTitle: 'Generative AI / LLM',
    eyebrowTitle: 'GENERATIVE AI & LLM',
    description:
      'Foundation language models, prompt engineering, retrieval-augmented generation, and structured context workflows.',
    accent: 'blue',
    icon: Sparkles,
  },
  {
    code: '04',
    key: 'Data Science & Analytics',
    displayTitle: 'Data Science & Analytics',
    eyebrowTitle: 'DATA SCIENCE & ANALYTICS',
    description:
      'Data preprocessing, exploratory analysis, statistical visualization, relational databases, and interactive BI reporting.',
    accent: 'cyan',
    icon: BarChart3,
  },
  {
    code: '05',
    key: 'Cloud & Automation',
    displayTitle: 'Cloud & Automation',
    eyebrowTitle: 'CLOUD & AUTOMATION',
    description:
      'Cloud platforms, enterprise workflow automation, low-code tooling, and project-based cloud deployments.',
    accent: 'purple',
    icon: Cloud,
  },
  {
    code: '06',
    key: 'Backend & Deployment',
    displayTitle: 'Backend & Deployment',
    eyebrowTitle: 'BACKEND & DEPLOYMENT',
    description:
      'API services, Python web frameworks, version control, containerization, and interactive application deployment.',
    accent: 'blue',
    icon: Server,
  },
];

function resolveCategoryKey(rawCategory: string): SkillCategory {
  const normalized = rawCategory.trim().toLowerCase();

  if (normalized === 'programming') {
    return 'Programming';
  }
  if (
    normalized === 'ai / machine learning' ||
    normalized === 'ai & machine learning'
  ) {
    return 'AI / Machine Learning';
  }
  if (
    normalized === 'generative ai / llm / rag' ||
    normalized === 'generative ai / llm' ||
    normalized.includes('generative ai')
  ) {
    return 'Generative AI / LLM / RAG';
  }
  if (
    normalized === 'data science & analytics' ||
    normalized.includes('data science')
  ) {
    return 'Data Science & Analytics';
  }
  if (
    normalized === 'cloud & automation' ||
    normalized.includes('cloud')
  ) {
    return 'Cloud & Automation';
  }
  if (
    normalized === 'backend & deployment' ||
    normalized.includes('backend')
  ) {
    return 'Backend & Deployment';
  }

  return 'AI / Machine Learning';
}

const ACCENT_STYLES: Record<
  SkillCategoryConfig['accent'],
  {
    eyebrow: string;
    iconBox: string;
    badgeBorder: string;
    badgeDot: string;
    progressChip: string;
    barFill: string;
  }
> = {
  cyan: {
    eyebrow: 'text-cyan-300',
    iconBox: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
    badgeBorder:
      'border-slate-700/85 bg-slate-900/75 text-slate-100 hover:border-cyan-400/55 hover:bg-cyan-500/10',
    badgeDot: 'bg-cyan-400',
    progressChip:
      'border-cyan-400/55 bg-cyan-500/15 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.16)]',
    barFill: 'bg-cyan-400',
  },
  purple: {
    eyebrow: 'text-purple-300',
    iconBox: 'border-purple-400/35 bg-purple-500/12 text-purple-300',
    badgeBorder:
      'border-slate-700/85 bg-slate-900/75 text-slate-100 hover:border-purple-400/55 hover:bg-purple-500/10',
    badgeDot: 'bg-purple-400',
    progressChip:
      'border-purple-400/55 bg-purple-500/15 text-purple-100 shadow-[0_0_16px_rgba(168,85,247,0.16)]',
    barFill: 'bg-purple-400',
  },
  blue: {
    eyebrow: 'text-blue-300',
    iconBox: 'border-blue-400/35 bg-blue-500/12 text-blue-300',
    badgeBorder:
      'border-slate-700/85 bg-slate-900/75 text-slate-100 hover:border-blue-400/55 hover:bg-blue-500/10',
    badgeDot: 'bg-blue-400',
    progressChip:
      'border-blue-400/55 bg-blue-500/15 text-blue-100 shadow-[0_0_16px_rgba(59,130,246,0.16)]',
    barFill: 'bg-blue-400',
  },
};

export function SkillsUniverseSection({
  skills,
  onSkillFocusChange,
}: SkillsUniverseSectionProps) {
  const reducedMotion = useReducedMotionPref();
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);

  const groupedCategories = useMemo(() => {
    const grouped = new Map<SkillCategory, SkillItem[]>();
    for (const category of ORDERED_CATEGORIES) {
      grouped.set(category.key, []);
    }

    const sortedSkills = [...skills].sort((a, b) => a.sortOrder - b.sortOrder);
    for (const skill of sortedSkills) {
      const targetKey = resolveCategoryKey(skill.category);
      const bucket = grouped.get(targetKey);
      if (bucket) {
        bucket.push(skill);
      }
    }

    return ORDERED_CATEGORIES.map((meta) => ({
      meta,
      items: grouped.get(meta.key) ?? [],
    })).filter((entry) => entry.items.length > 0);
  }, [skills]);

  const totalCount = groupedCategories.length;
  const safeActiveIdx = Math.min(
    activeCategoryIdx,
    Math.max(0, totalCount - 1),
  );
  const currentEntry = groupedCategories[safeActiveIdx];

  const handleCategoryInView = (
    idx: number,
    category: SkillCategory,
    categorySkills: SkillItem[],
  ) => {
    setActiveCategoryIdx(idx);
    onSkillFocusChange?.(category, categorySkills[0]?.id ?? null);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="snap-section relative overflow-x-clip py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-400">
            08 // Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Skills
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Technologies, tools, and frameworks I use across AI, Machine
            Learning, Generative AI, Data Science, and Software Development.
          </p>
        </div>

        {totalCount === 0 ? (
          <GlassCard className="py-10 text-center">
            <p className="text-sm text-slate-400">No skills published yet.</p>
          </GlassCard>
        ) : (
          <>
            {/* Informational Category Progress Indicator */}
            <div
              aria-label="Skill category scroll progress"
              className="sticky top-20 z-20 mb-12 sm:mb-16"
            >
              <div className="glass-panel rounded-2xl border border-slate-800/90 px-4 py-3 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm">
                    <span
                      className={cn(
                        'font-semibold',
                        currentEntry
                          ? ACCENT_STYLES[currentEntry.meta.accent].eyebrow
                          : 'text-cyan-300',
                      )}
                    >
                      {String(safeActiveIdx + 1).padStart(2, '0')} /{' '}
                      {String(totalCount).padStart(2, '0')}
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      &ndash;
                    </span>
                    <span className="font-medium text-white">
                      {currentEntry?.meta.displayTitle}
                    </span>
                  </div>

                  {/* Compact desktop category indicators (informational only) */}
                  <div
                    aria-hidden="true"
                    className="hidden items-center gap-1.5 lg:flex"
                  >
                    {groupedCategories.map(({ meta }, idx) => {
                      const isActive = idx === safeActiveIdx;
                      const style = ACCENT_STYLES[meta.accent];
                      return (
                        <span
                          key={meta.key}
                          className={cn(
                            'rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors duration-200',
                            isActive
                              ? style.progressChip
                              : 'border-slate-800/80 bg-slate-950/60 text-slate-500',
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Progress Segmented Track */}
                <div
                  aria-hidden="true"
                  className="mt-2.5 grid gap-1.5"
                  style={{
                    gridTemplateColumns: `repeat(${totalCount}, minmax(0, 1fr))`,
                  }}
                >
                  {groupedCategories.map(({ meta }, idx) => {
                    const isActive = idx === safeActiveIdx;
                    const isVisited = idx < safeActiveIdx;
                    const style = ACCENT_STYLES[meta.accent];
                    return (
                      <div
                        key={meta.key}
                        className="h-1 overflow-hidden rounded-full bg-slate-800/90"
                      >
                        <div
                          className={cn(
                            'h-full rounded-full transition-all duration-300',
                            isActive
                              ? `${style.barFill} w-full`
                              : isVisited
                                ? `${style.barFill} w-full opacity-40`
                                : 'w-0',
                          )}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category-by-Category Vertical Scroll Stages */}
            <div className="space-y-20 sm:space-y-28 lg:space-y-32">
              {groupedCategories.map(({ meta, items }, idx) => {
                const CategoryIcon = meta.icon;
                const style = ACCENT_STYLES[meta.accent];
                const displayNumber = String(idx + 1).padStart(2, '0');
                const totalFormatted = String(totalCount).padStart(2, '0');

                return (
                  <motion.article
                    key={meta.key}
                    aria-labelledby={`skill-cat-${meta.code}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    onViewportEnter={() =>
                      handleCategoryInView(idx, meta.key, items)
                    }
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="flex min-h-[46svh] items-center sm:min-h-[52svh]"
                  >
                    <GlassCard
                      glowAccent={meta.accent}
                      className="w-full p-6 sm:p-8 lg:p-10"
                    >
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-4">
                          <div
                            className={cn(
                              'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border',
                              style.iconBox,
                            )}
                          >
                            <CategoryIcon
                              className="h-6 w-6"
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <p
                              className={cn(
                                'font-mono text-xs uppercase tracking-[0.2em]',
                                style.eyebrow,
                              )}
                            >
                              {displayNumber} / {meta.eyebrowTitle}
                            </p>
                            <h3
                              id={`skill-cat-${meta.code}`}
                              className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                            >
                              {meta.displayTitle}
                            </h3>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                              {meta.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 font-mono text-xs text-slate-300">
                          <span className={style.eyebrow}>
                            {displayNumber}/{totalFormatted}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            &bull;
                          </span>
                          <span>
                            {items.length}{' '}
                            {items.length === 1 ? 'Skill' : 'Skills'}
                          </span>
                        </div>
                      </div>

                      <div className="mt-7 border-t border-slate-800/80 pt-6">
                        <ul
                          aria-label={`${meta.displayTitle} skills`}
                          className="flex flex-wrap gap-2.5 sm:gap-3"
                        >
                          {items.map((skill) => (
                            <li
                              key={skill.id}
                              className={cn(
                                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm',
                                style.badgeBorder,
                              )}
                            >
                              {skill.logoUrl ? (
                                <img
                                  src={skill.logoUrl}
                                  alt=""
                                  aria-hidden="true"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                  className="h-4 w-4 shrink-0 object-contain"
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    'h-1.5 w-1.5 shrink-0 rounded-full',
                                    style.badgeDot,
                                  )}
                                />
                              )}
                              <span>{skill.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </motion.article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
