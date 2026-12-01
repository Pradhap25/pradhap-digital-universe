import { motion } from 'framer-motion';
import { CutoutPortrait } from '@/components/ui/CutoutPortrait';
import { cn } from '@/components/ui/cn';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { SiteProfile } from '@/types/portfolio';

interface AboutIdentitySectionProps {
  profile: SiteProfile;
}

const BIO_HIGHLIGHT_PATTERN =
  /(National\s+Gold\s+Medalist\s+in\s+Silambam|Best\s+Idea\s+Award|Hon['’]ble\s+Minister\s+Thiru\s+Anbil\s+Mahesh\s+Poyyamozhi)/gi;

function getHighlightClass(segment: string): string | null {
  const normalized = segment.toLowerCase().replace(/\s+/g, ' ').trim();
  if (normalized === 'national gold medalist in silambam') {
    return 'font-semibold text-[#FFD700]';
  }
  if (normalized === 'best idea award') {
    return 'font-semibold text-[#FF4DE1]';
  }
  if (/^hon['’]ble minister thiru anbil mahesh poyyamozhi$/.test(normalized)) {
    return 'font-semibold text-[#C77DFF]';
  }
  return null;
}

function renderHighlightedBio(text: string) {
  const parts = text.split(BIO_HIGHLIGHT_PATTERN);
  return parts.map((part, index) => {
    const highlightClass = getHighlightClass(part);
    if (!highlightClass) {
      return part;
    }
    return (
      <span key={`${index}-${part}`} className={highlightClass}>
        {part}
      </span>
    );
  });
}

interface ProfileJourneyStage {
  index: string;
  title: string;
  lineClass: string;
  content: string;
}

function splitBioIntoStages(bio: string): ProfileJourneyStage[] {
  const sentences = bio
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  let stage1Sentences: string[] = [];
  let stage2Sentences: string[] = [];
  let stage3Sentences: string[] = [];

  if (sentences.length >= 3) {
    const journeyIdx = sentences.findIndex((s) =>
      /livanova|sap labs|internship|industry exposure/i.test(s),
    );
    const achievementIdx = sentences.findIndex((s) =>
      /silambam|gold medalist|best idea award|minister/i.test(s),
    );

    if (journeyIdx > 0 && achievementIdx > journeyIdx) {
      stage1Sentences = sentences.slice(0, journeyIdx);
      stage2Sentences = sentences.slice(journeyIdx, achievementIdx);
      stage3Sentences = sentences.slice(achievementIdx);
    } else {
      stage1Sentences = [sentences[0]];
      stage2Sentences = [sentences[1]];
      stage3Sentences = sentences.slice(2);
    }
  } else if (sentences.length === 2) {
    stage1Sentences = [sentences[0]];
    stage2Sentences = [sentences[1]];
  } else {
    stage1Sentences = sentences;
  }

  const stages: ProfileJourneyStage[] = [
    {
      index: '01',
      title: 'Introduction',
      lineClass: 'from-[#F000D0]/80 via-[#650078]/45 to-transparent',
      content: stage1Sentences.join(' '),
    },
    {
      index: '02',
      title: 'Professional Journey',
      lineClass: 'from-[#C77DFF]/80 via-[#D000B5]/45 to-transparent',
      content: stage2Sentences.join(' '),
    },
    {
      index: '03',
      title: 'Achievements & Recognition',
      lineClass: 'from-[#FFD700]/80 via-[#F000D0]/45 to-transparent',
      content: stage3Sentences.join(' '),
    },
  ];

  return stages.filter((stage) => stage.content.length > 0);
}

export function AboutIdentitySection({
  profile,
}: AboutIdentitySectionProps) {
  const reducedMotion = useReducedMotionPref();
  const stages = splitBioIntoStages(profile.bio);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="snap-section relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-14">
        {/* Profile Photograph (sticky alongside stages on desktop, centered above Stage 01 on mobile) */}
        <div className="flex items-center justify-center pt-24 pb-4 lg:sticky lg:top-0 lg:col-span-5 lg:h-[100svh] lg:py-0">
          <div className="glass-panel royal-angular-card relative z-10 flex h-[340px] w-[260px] flex-col items-center justify-between overflow-hidden rounded-[2rem] border border-[#4B2458] p-4 shadow-[0_24px_60px_-24px_rgba(208,0,181,0.34)] sm:h-[385px] sm:w-[295px]">
            {profile.portraitUrl ? (
              <div className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_35%,rgba(208,0,181,0.22),rgba(11,6,16,0.92)_76%)]">
                <CutoutPortrait
                  src={profile.portraitUrl}
                  alt={`${profile.fullName} portrait`}
                  className="h-[94%] w-auto object-contain object-bottom"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0610] via-[#0B0610]/70 to-transparent" />
                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between rounded-xl border border-[#A67C00]/55 bg-[#16091D]/85 px-3 py-1.5 backdrop-blur-md">
                  <span className="text-xs font-semibold text-[#FFF8FF]">
                    {profile.fullName}
                  </span>
                  <span className="font-mono text-[10px] text-[#FFD700]">
                    AI &amp; DS
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#4B2458] bg-[#190D22]/80 p-4 text-center">
                <p className="text-sm font-semibold text-[#FFF8FF]">
                  {profile.fullName}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#FFD700]">
                  Portrait Slot
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Scroll-Based Sequential Profile Stages (driven by main page scroll) */}
        <div className="lg:col-span-7">
          {stages.map((stage, idx) => (
            <motion.article
              key={stage.index}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={cn(
                'flex flex-col justify-center',
                idx === 0
                  ? 'min-h-[44svh] pb-20 pt-4 lg:min-h-[100svh] lg:py-24'
                  : 'min-h-[75svh] snap-start py-20 sm:min-h-[82svh] lg:min-h-[100svh] lg:py-24',
              )}
            >
              <div className="max-w-2xl space-y-5">
                {idx === 0 ? (
                  <h2
                    id="about-heading"
                    className="text-3xl font-bold tracking-tight text-[#FFF8FF] sm:text-4xl"
                  >
                    <span className="text-gradient-universe">PROFILE</span>
                  </h2>
                ) : null}

                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#FFF8FF] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <div
                    aria-hidden="true"
                    className={cn('mt-3 h-px w-20 bg-gradient-to-r', stage.lineClass)}
                  />
                </div>

                <p className="text-base leading-relaxed text-[#D3C5D8] sm:text-[17px] sm:leading-8">
                  {stage.index === '03'
                    ? renderHighlightedBio(stage.content)
                    : stage.content}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
