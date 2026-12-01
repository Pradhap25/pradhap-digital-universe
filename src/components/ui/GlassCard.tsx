import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glowAccent?: 'magenta' | 'purple' | 'gold' | 'cyan' | 'blue' | 'none';
  angularGold?: boolean;
}

const ACCENT_RING: Record<NonNullable<GlassCardProps['glowAccent']>, string> = {
  magenta: 'hover:border-[#F000D0]/55',
  purple: 'hover:border-[#C77DFF]/50',
  gold: 'border-[#A67C00]/55 hover:border-[#FFD700]/70',
  cyan: 'hover:border-[#F000D0]/50',
  blue: 'hover:border-[#C77DFF]/50',
  none: '',
};

export function GlassCard({
  children,
  className,
  glowAccent = 'magenta',
  angularGold = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-panel rounded-2xl p-6 transition-colors duration-300',
        angularGold && 'royal-angular-card',
        ACCENT_RING[glowAccent],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
