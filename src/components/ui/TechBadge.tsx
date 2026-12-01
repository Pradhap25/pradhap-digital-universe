import { cn } from './cn';

interface TechBadgeProps {
  label: string;
  tone?: 'magenta' | 'purple' | 'gold' | 'cyan' | 'blue' | 'slate';
  className?: string;
}

const TONE_MAP: Record<NonNullable<TechBadgeProps['tone']>, string> = {
  magenta: 'border-[#D000B5]/45 bg-[#D000B5]/12 text-[#FF4DE1]',
  purple: 'border-[#C77DFF]/40 bg-[#650078]/25 text-[#FFF8FF]',
  gold: 'border-[#FFD700]/45 bg-[#A67C00]/20 text-[#FFE58A]',
  cyan: 'border-[#D000B5]/40 bg-[#31003F]/55 text-[#FFF8FF]',
  blue: 'border-[#C77DFF]/40 bg-[#24102D]/85 text-[#D3C5D8]',
  slate: 'border-[#4B2458] bg-[#190D22]/85 text-[#D3C5D8]',
};

export function TechBadge({ label, tone = 'purple', className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs',
        TONE_MAP[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
