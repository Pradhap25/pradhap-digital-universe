import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from './cn';

type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-royal border border-[#FF4DE1]/45 text-[#FFF8FF] font-semibold shadow-[0_10px_28px_-8px_rgba(208,0,181,0.5)] hover:brightness-110 hover:border-[#FFD700]/55',
  secondary:
    'glass-panel text-[#FFE58A] border border-[#A67C00]/65 hover:border-[#FFD700]/80 hover:bg-[#24102D]',
  gold:
    'bg-gradient-gold border border-[#FFE58A]/60 text-[#0B0610] font-semibold shadow-[0_10px_28px_-8px_rgba(255,215,0,0.4)] hover:brightness-110',
  ghost:
    'text-[#D3C5D8] hover:text-[#FFE58A] hover:bg-[#24102D]/80',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function NeonButton({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...props
}: NeonButtonProps) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_STYLES[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface NeonLinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function NeonLinkButton({
  variant = 'primary',
  className,
  children,
  ...props
}: NeonLinkButtonProps) {
  return (
    <a className={cn(BASE_CLASSES, VARIANT_STYLES[variant], className)} {...props}>
      {children}
    </a>
  );
}
