'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';

interface Props {
  label: string;
  value: number;
  suffix: string;
  delta: string;
  up: boolean;
  color: string;
  delay?: number;
}

export default function KpiCard({ label, value, suffix, delta, up, color, delay = 0 }: Props) {
  const count = useAnimatedCounter(value);

  const formatted =
    suffix === '$'
      ? `$${count.toLocaleString()}`
      : suffix === '%'
      ? `${count}%`
      : count.toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative rounded-2xl p-5 overflow-hidden border border-white/8 bg-white/5 backdrop-blur-sm group cursor-default"
    >
      {/* Gradient glow */}
      <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br ${color} opacity-20 blur-2xl group-hover:opacity-35 transition-opacity duration-500`} />

      <div className="relative z-10">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">{label}</p>
        <p className="text-3xl font-bold text-white tracking-tight">{formatted}</p>
        <div className={`flex items-center gap-1 mt-2 text-xs font-semibold ${up ? 'text-emerald-400' : 'text-red-400'}`}>
          {up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {delta} <span className="text-slate-600 font-normal">vs last month</span>
        </div>
      </div>
    </motion.div>
  );
}
