import { motion, type MotionValue, useSpring } from 'framer-motion';
import {
  Award,
  Briefcase,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/components/ui/cn';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import type { PortfolioSectionId } from '@/types/portfolio';

interface NavNode {
  id: PortfolioSectionId;
  label: string;
  shortLabel: string;
  code: string;
  icon: typeof Sparkles;
}

const UNIVERSE_NODES: readonly NavNode[] = [
  { id: 'identity', label: 'Home', shortLabel: 'Home', code: '01', icon: Sparkles },
  { id: 'about', label: 'About Me', shortLabel: 'About', code: '02', icon: User },
  { id: 'education', label: 'Education', shortLabel: 'Edu', code: '03', icon: GraduationCap },
  { id: 'experience', label: 'Career Journey', shortLabel: 'Career', code: '04', icon: Briefcase },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects', code: '05', icon: Layers },
  { id: 'research', label: 'Research', shortLabel: 'Research', code: '06', icon: FlaskConical },
  { id: 'achievements', label: 'Achievements', shortLabel: 'Awards', code: '07', icon: Award },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills', code: '08', icon: Cpu },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', code: '09', icon: Mail },
];

interface UniverseNavProps {
  activeSection: PortfolioSectionId;
  brandTitle: string;
  scrollYProgress: MotionValue<number>;
}

export function UniverseNav({
  activeSection,
  brandTitle,
  scrollYProgress,
}: UniverseNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotionPref();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const activeNode =
    UNIVERSE_NODES.find((node) => node.id === activeSection) ?? UNIVERSE_NODES[0];

  const jumpToSection = (id: PortfolioSectionId) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      {/* Top Floating Telemetry Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-[#4B2458] bg-[#16091D]/85 px-4 py-2.5 backdrop-blur-xl shadow-[0_14px_34px_-12px_rgba(11,6,16,0.95)]">
          <button
            type="button"
            onClick={() => jumpToSection('identity')}
            className="inline-flex cursor-pointer items-center gap-2.5 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#FFD700]/45 bg-[#31003F]/80 text-[#FFD700]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="text-gradient-universe block text-sm font-bold tracking-tight sm:text-base">
                {brandTitle}
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border border-[#4B2458] bg-[#24102D]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#FFE58A]">
              {activeNode.code} // {activeNode.label}
            </span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D000B5]/40 bg-[#650078]/25 px-3 py-1.5 font-mono text-xs text-[#FFF8FF] transition-colors hover:border-[#FFD700]/65 hover:text-[#FFE58A]"
            >
              <Shield className="h-3.5 w-3.5 text-[#FFD700]" aria-hidden="true" />
              <span>Admin</span>
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-[#4B2458] bg-[#190D22]/85 px-3 py-1.5 text-xs font-medium text-[#FFF8FF] hover:border-[#FFD700]/55 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-universe-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="font-mono text-[#FFD700]">{activeNode.code}</span>
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Top Scroll Progress Line */}
        <div className="mx-auto mt-1 max-w-7xl overflow-hidden rounded-full px-2">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-[2px] w-full rounded-full bg-gradient-to-r from-[#A67C00] via-[#FFD700] to-[#F000D0]"
          />
        </div>
      </header>

      {/* Mobile Glass Command Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-universe-nav"
          aria-label="Mobile universe navigation"
          className="glass-dock fixed inset-x-4 top-20 z-50 rounded-2xl p-4 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {UNIVERSE_NODES.map((node) => {
              const Icon = node.icon;
              const isActive = activeSection === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => jumpToSection(node.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors',
                    isActive
                      ? 'border-[#FFD700]/55 bg-[#D000B5]/20 text-[#FFE58A]'
                      : 'border-[#4B2458] bg-[#190D22]/80 text-[#D3C5D8] hover:border-[#F000D0]/50 hover:text-[#FFF8FF]',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-3.5 w-3.5 shrink-0',
                      isActive ? 'text-[#FFD700]' : 'text-[#C77DFF]',
                    )}
                    aria-hidden="true"
                  />
                  <span>{node.label}</span>
                </button>
              );
            })}
          </div>
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#D000B5]/40 bg-[#650078]/30 px-3 py-2 font-mono text-xs text-[#FFF8FF]"
          >
            <Shield className="h-3.5 w-3.5 text-[#FFD700]" aria-hidden="true" />
            <span>Admin Portal</span>
          </Link>
        </nav>
      ) : null}

      {/* Desktop Floating Bottom Glass Dock */}
      <nav
        aria-label="Primary universe dock navigation"
        className="fixed bottom-4 left-1/2 z-40 hidden max-w-[96vw] -translate-x-1/2 md:block"
      >
        <div className="glass-dock relative flex items-center gap-0.5 rounded-2xl p-1.5">
          {UNIVERSE_NODES.map((node) => {
            const Icon = node.icon;
            const isActive = activeSection === node.id;
            return (
              <button
                key={node.id}
                type="button"
                title={node.label}
                aria-label={node.label}
                onClick={() => jumpToSection(node.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'group relative flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-2 text-[11px] font-medium transition-colors xl:px-2.5 xl:text-xs',
                  isActive
                    ? 'text-[#FFF8FF]'
                    : 'text-[#D3C5D8] hover:text-[#FFE58A]',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="universe-dock-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="bg-gradient-royal absolute inset-0 -z-10 rounded-xl border border-[#FFD700]/45 shadow-[0_0_22px_rgba(208,0,181,0.34)]"
                  />
                ) : null}
                <Icon
                  className={cn(
                    'h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110',
                    isActive
                      ? 'text-[#FFD700]'
                      : 'text-[#A995B2] group-hover:text-[#FFD700]',
                  )}
                  aria-hidden="true"
                />
                <span className={isActive ? 'inline' : 'hidden lg:inline'}>
                  {node.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
