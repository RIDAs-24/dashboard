import { clsx } from 'clsx';
import { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'ghost' | 'danger' | 'outline';
type Size = 'sm' | 'md';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20',
  ghost:   'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white',
  danger:  'bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-400/20',
  outline: 'border border-white/15 text-slate-300 hover:border-white/30 hover:text-white',
};

const SIZES: Record<Size, string> = {
  sm: 'px-3 py-2 md:py-1.5 text-xs min-h-[32px] md:min-h-0', // Larger touch target on mobile
  md: 'px-4 py-3 md:py-2 text-sm min-h-[44px] md:min-h-0',  // WCAG recommended 44px min height for touch
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export default function Button({
  variant = 'ghost',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
