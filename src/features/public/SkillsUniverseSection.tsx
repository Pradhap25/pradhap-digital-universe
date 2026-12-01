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
  accent: 'gold' | 'magenta' | 'purple';
  icon: typeof Code2;
}

const ORDERED_CATEGORIES: readonly SkillCategoryConfig[] = [
  {
    code: '01',
    key: 'Programming',
    displayTitle: 'Programming',
    eyebrowTitle: 'PROGRAMMING',
    description:
      'Core programming and database querying languages used for ML pipelines, analytics, and backend engineering.',
    accent: 'gold',
    icon: Code2,
  },
  {
    code: '02',
    key: 'AI / Machine Learning',
    displayTitle: 'AI / Machine Learning',
    eyebrowTitle: 'AI & MACHINE LEARNING',
    description:
      'Machine learning algorithms, neural network architectures, and computer vision models for detection and classification.',
    accent: 'magenta',
    icon: BrainCircuit,
  },
  {
    code: '03',
    key: 'Generative AI / LLM / RAG',
    displayTitle: 'Generative AI / LLM',
    eyebrowTitle: 'GENERATIVE AI & LLM',
    description:
      'Foundation language models, prompt engineering, retrieval-augmented generation, and structured context workflows.',
    accent: 'purple',
    icon: Sparkles,
  },
  {
    code: '04',
    key: 'Data Science & Analytics',
    displayTitle: 'Data Science & Analytics',
    eyebrowTitle: 'DATA SCIENCE & ANALYTICS',
    description:
      'Data preprocessing, exploratory analysis, statistical visualization, relational databases, and interactive BI reporting.',
    accent: 'gold',
    icon: BarChart3,
  },
  {
    code: '05',
    key: 'Cloud & Automation',
    displayTitle: 'Cloud & Automation',
    eyebrowTitle: 'CLOUD & AUTOMATION',
    description:
      'Cloud services, enterprise workflow automation, low-code tooling, and project-based cloud deployments.',
    accent: 'magenta',
    icon: Cloud,
  },
  {
    code: '06',
    key: 'Backend & Deployment',
    displayTitle: 'Backend & Deployment',
    eyebrowTitle: 'BACKEND & DEPLOYMENT',
    description:
      'API services, Python web frameworks, version control, containerization, and interactive application deployment.',
    accent: 'purple',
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
    lineClass: string;
    iconBox: string;
    badgeBorder: string;
    badgeDot: string;
    progressItem: string;
    barFill: string;
  }
> = {
  gold: {
    eyebrow: 'text-[#FFD700]',
    lineClass: 'from-[#FFD700]/80 via-[#F000D0]/45 to-transparent',
    iconBox: 'border-[#FFD700]/45 bg-[#A67C00]/20 text-[#FFD700]',
    badgeBorder:
      'border-[#4B2458] bg-[#190D22]/85 text-[#FFF8FF] hover:border-[#FFD700]/60 hover:bg-[#24102D]',
    badgeDot: 'bg-[#FFD700]',
    progressItem: 'border-[#FFD700] bg-[#A67C00]/12 text-[#FFF8FF]',
    barFill: 'bg-[#FFD700]',
  },
  magenta: {
    eyebrow: 'text-[#FF4DE1]',
    lineClass: 'from-[#F000D0]/80 via-[#650078]/45 to-transparent',
    iconBox: 'border-[#F000D0]/45 bg-[#D000B5]/18 text-[#FF4DE1]',
    badgeBorder:
      'border-[#4B2458] bg-[#190D22]/85 text-[#FFF8FF] hover:border-[#F000D0]/60 hover:bg-[#24102D]',
    badgeDot: 'bg-[#F000D0]',
    progressItem: 'border-[#F000D0] bg-[#D000B5]/15 text-[#FFF8FF]',
    barFill: 'bg-[#F000D0]',
  },
  purple: {
    eyebrow: 'text-[#C77DFF]',
    lineClass: 'from-[#C77DFF]/80 via-[#D000B5]/45 to-transparent',
    iconBox: 'border-[#C77DFF]/45 bg-[#650078]/28 text-[#C77DFF]',
    badgeBorder:
      'border-[#4B2458] bg-[#190D22]/85 text-[#FFF8FF] hover:border-[#C77DFF]/60 hover:bg-[#24102D]',
    badgeDot: 'bg-[#C77DFF]',
    progressItem: 'border-[#C77DFF] bg-[#650078]/20 text-[#FFF8FF]',
    barFill: 'bg-[#C77DFF]',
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
  const currentEntry = groupedCategories[safeActiveIdx] ?? null;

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
      className="snap-section relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN — Sticky Section Anchor & Informational Scroll Progress */}
        <aside className="pt-24 pb-4 lg:sticky lg:top-0 lg:col-span-4 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#FFD700]">
            08 // Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#FFF8FF] sm:text-4xl"
          >
            Skills
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#D3C5D8] sm:text-base">
            Technologies, tools, and frameworks I use across AI, Machine
            Learning, Generative AI, Data Science, and Software Development.
          </p>

          {totalCount > 0 && currentEntry ? (
            <>
              {/* Mobile / Tablet Compact Progress Readout */}
              <div
                aria-label="Skill category scroll progress"
                className="mt-6 rounded-xl border border-[#4B2458] bg-[#190D22]/85 px-4 py-3 lg:hidden"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span
                    className={ACCENT_STYLES[currentEntry.meta.accent].eyebrow}
                  >
                    {String(safeActiveIdx + 1).padStart(2, '0')} /{' '}
                    {String(totalCount).padStart(2, '0')} &ndash;{' '}
                    {currentEntry.meta.displayTitle}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="mt-2 grid gap-1"
                  style={{
                    gridTemplateColumns: `repeat(${totalCount}, minmax(0, 1fr))`,
                  }}
                >
                  {groupedCategories.map(({ meta }, idx) => {
                    const style = ACCENT_STYLES[meta.accent];
                    const isActive = idx === safeActiveIdx;
                    const isVisited = idx < safeActiveIdx;
                    return (
                      <div
                        key={meta.key}
                        className="h-1 overflow-hidden rounded-full bg-[#24102D]"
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

              {/* Desktop Sticky Informational Category Sequence */}
              <div
                aria-label="Skill category scroll progress"
                className="mt-8 hidden space-y-1.5 lg:block"
              >
                {groupedCategories.map(({ meta, items }, idx) => {
                  const isActive = idx === safeActiveIdx;
                  const style = ACCENT_STYLES[meta.accent];
                  return (
                    <div
                      key={meta.key}
                      className={cn(
                        'flex items-center justify-between border-l-2 py-2.5 pl-4 pr-3 text-sm font-medium transition-all duration-200',
                        isActive
                          ? style.progressItem
                          : 'border-[#4B2458]/70 text-[#A995B2]',
                      )}
                    >
                      <span className="truncate">
                        <span className="mr-2 font-mono text-xs opacity-75">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {meta.displayTitle}
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[11px] opacity-70">
                        {items.length}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}
        </aside>

        {/* RIGHT COLUMN — Main-Page Scroll-Driven Sequential Category Stages */}
        <div className="lg:col-span-8">
          {totalCount === 0 ? (
            <div className="flex min-h-[50svh] items-center">
              <p className="text-sm text-[#A995B2]">No skills published yet.</p>
            </div>
          ) : (
            groupedCategories.map(({ meta, items }, idx) => {
              const CategoryIcon = meta.icon;
              const style = ACCENT_STYLES[meta.accent];
              const displayNumber = String(idx + 1).padStart(2, '0');
              const totalFormatted = String(totalCount).padStart(2, '0');

              return (
                <motion.article
                  key={meta.key}
                  aria-labelledby={`skill-cat-${meta.code}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  onViewportEnter={() =>
                    handleCategoryInView(idx, meta.key, items)
                  }
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={cn(
                    'flex flex-col justify-center',
                    idx === 0
                      ? 'min-h-[50svh] pb-20 pt-4 lg:min-h-[100svh] lg:py-24'
                      : 'min-h-[75svh] snap-start py-20 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24',
                  )}
                >
                  <div className="max-w-3xl">
                    {/* Category Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                            style.iconBox,
                          )}
                        >
                          <CategoryIcon
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </div>
                        <p
                          className={cn(
                            'font-mono text-xs uppercase tracking-[0.22em]',
                            style.eyebrow,
                          )}
                        >
                          {displayNumber} / {meta.eyebrowTitle}
                        </p>
                      </div>

                      <span className="rounded-full border border-[#4B2458] bg-[#190D22]/85 px-3 py-1 font-mono text-xs text-[#D3C5D8]">
                        <span className={style.eyebrow}>
                          {displayNumber} / {totalFormatted}
                        </span>
                        <span className="mx-1.5 text-[#4B2458]" aria-hidden="true">
                          &bull;
                        </span>
                        {items.length} {items.length === 1 ? 'Skill' : 'Skills'}
                      </span>
                    </div>

                    <h3
                      id={`skill-cat-${meta.code}`}
                      className="mt-5 text-2xl font-bold tracking-tight text-[#FFF8FF] sm:text-4xl"
                    >
                      {meta.displayTitle}
                    </h3>

                    <div
                      aria-hidden="true"
                      className={cn(
                        'mt-4 h-px w-24 bg-gradient-to-r',
                        style.lineClass,
                      )}
                    />

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D3C5D8] sm:text-[17px] sm:leading-8">
                      {meta.description}
                    </p>

                    {/* Clean Readable Skill Badges */}
                    <ul
                      aria-label={`${meta.displayTitle} skills`}
                      className="mt-8 flex flex-wrap gap-3"
                    >
                      {items.map((skill) => (
                        <li
                          key={skill.id}
                          className={cn(
                            'inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-sm transition-colors duration-200 sm:text-sm',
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
                </motion.article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
