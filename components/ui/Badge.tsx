import { clsx } from 'clsx';

type StatusVariant = 'active' | 'inactive' | 'banned';
type RoleVariant = 'Admin' | 'Editor' | 'Viewer';
type Variant = StatusVariant | RoleVariant | string;

const STATUS_STYLES: Record<StatusVariant, string> = {
  active:   'bg-emerald-500/15 text-emerald-400 border-emerald-400/20',
  inactive: 'bg-amber-500/15   text-amber-400   border-amber-400/20',
  banned:   'bg-red-500/15     text-red-400     border-red-400/20',
};

const ROLE_STYLES: Record<RoleVariant, string> = {
  Admin:  'bg-indigo-500/15 text-indigo-400 border-indigo-400/20',
  Editor: 'bg-sky-500/15    text-sky-400    border-sky-400/20',
  Viewer: 'bg-slate-500/15  text-slate-400  border-slate-400/20',
};

interface BadgeProps {
  value: Variant;
  className?: string;
}

export default function Badge({ value, className }: BadgeProps) {
  const style =
    STATUS_STYLES[value as StatusVariant] ??
    ROLE_STYLES[value as RoleVariant] ??
    'bg-white/10 text-white border-white/10';

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        style,
        className
      )}
    >
      {value}
    </span>
  );
}
