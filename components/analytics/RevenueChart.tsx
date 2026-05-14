'use client';

import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { REVENUE_DATA } from '@/lib/data';
import Card from '@/components/ui/Card';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-4 py-3 rounded-xl bg-[#111118] border border-white/10 shadow-xl text-sm">
      <p className="text-slate-400 mb-2 font-medium">{label}</p>
      {payload.map((p: { name: string; value: number; color: string }) => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function RevenueChart() {
  return (
    <Card className="p-5 w-full min-w-0">
      <div className="mb-4">
        <p className="text-sm font-bold text-white">Revenue Growth</p>
        <p className="text-xs text-slate-500">Monthly revenue vs profit — 2024</p>
      </div>
      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={REVENUE_DATA}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: 12, fontSize: 12, color: '#94a3b8' }} />
            <Line type="monotone" dataKey="revenue" stroke="url(#revGrad)" strokeWidth={2.5} dot={false} name="Revenue" />
            <Line type="monotone" dataKey="profit" stroke="#34d399" strokeWidth={2} dot={false} strokeDasharray="5 3" name="Profit" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
