import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Code2, Github, Linkedin } from 'lucide-react';
import { useRef } from 'react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { SiteProfile } from '@/types/portfolio';

interface HeroSectionProps {
  profile: SiteProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const githubHref = profile.githubUrl?.trim() || 'https://github.com/Pradhap25';
  const leetcodeHref =
    profile.leetcodeUrl?.trim() || 'https://leetcode.com/u/M_Lalpradhap/';
  const linkedinHref =
    profile.linkedinUrl?.trim() ||
    'https://www.linkedin.com/in/m-lal-pradhap-544432255/';

  return (
    <section
      ref={sectionRef}
      id="identity"
      aria-labelledby="hero-heading"
      className="snap-section relative flex items-center px-4 pt-24 pb-24 sm:px-6 lg:px-8"
    >
      <motion.div
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-7xl"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#4B2458] bg-[#190D22]/85 px-4 py-1.5 text-xs font-medium text-[#FFE58A] backdrop-blur-md shadow-[0_0_24px_-10px_rgba(208,0,181,0.35)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]" />
            <span>{profile.availabilityStatus}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="font-mono text-xs uppercase tracking-[0.26em] text-[#C77DFF] sm:text-sm"
          >
            {profile.fullName} &bull; {profile.location}
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-4 text-4xl font-bold tracking-tight text-[#FFF8FF] sm:text-6xl lg:text-7xl lg:leading-[1.06]"
          >
            <span className="text-gradient-universe block">
              {profile.heroHeadline}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href={githubHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#4B2458] bg-[#190D22]/85 px-4 py-2.5 text-sm text-[#D3C5D8] transition-colors hover:border-[#F000D0]/60 hover:text-[#FFE58A]"
            >
              <Github className="h-4 w-4 text-[#C77DFF]" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={leetcodeHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#4B2458] bg-[#190D22]/85 px-4 py-2.5 text-sm text-[#D3C5D8] transition-colors hover:border-[#FFD700]/60 hover:text-[#FFE58A]"
            >
              <Code2 className="h-4 w-4 text-[#FFD700]" aria-hidden="true" />
              <span>LeetCode</span>
            </a>

            <a
              href={linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#4B2458] bg-[#190D22]/85 px-4 py-2.5 text-sm text-[#D3C5D8] transition-colors hover:border-[#FF4DE1]/60 hover:text-[#FFF8FF]"
            >
              <Linkedin className="h-4 w-4 text-[#FF4DE1]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Scroll Telemetry Prompt */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-14 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#A995B2] transition-colors hover:text-[#FFE58A]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#A67C00]/70 bg-[#24102D]/85 text-[#FFD700]">
            <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
          </span>
          <span>Scroll to explore portfolio</span>
        </motion.a>
      </motion.div>
    </section>
  );
}
