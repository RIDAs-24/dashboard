'use client';

import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { ACTIVITY_DATA } from '@/lib/data';
import Card from '@/components/ui/Card';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-4 py-3 rounded-xl bg-[#111118] border border-white/10 shadow-xl text-sm">
      <p className="text-slate-400 mb-1 font-medium">{label}</p>
      {payload.map((p: { name: string; value: number; color: string }) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function ActivityChart() {
  return (
    <Card className="p-5 w-full min-w-0">
      <div className="mb-4">
        <p className="text-sm font-bold text-white">Weekly Activity</p>
        <p className="text-xs text-slate-500">Commits & code reviews this week</p>
      </div>
      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={ACTIVITY_DATA} barGap={4}>
            <defs>
              <linearGradient id="commitGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.4} />
              </linearGradient>
              <linearGradient id="reviewGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0.4} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="commits" fill="url(#commitGrad)" radius={[5, 5, 0, 0]} name="Commits" barSize={14} />
            <Bar dataKey="reviews" fill="url(#reviewGrad)" radius={[5, 5, 0, 0]} name="Reviews" barSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
