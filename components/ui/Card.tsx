import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm',
        hover && 'transition-all duration-300 hover:border-white/15 hover:bg-white/8 hover:shadow-xl hover:shadow-black/20',
        className
      )}
    >
      {children}
    </div>
  );
}
