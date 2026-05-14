'use client';

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { DISTRIBUTION_DATA } from '@/lib/data';
import Card from '@/components/ui/Card';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-xl bg-[#111118] border border-white/10 text-sm">
      <p style={{ color: payload[0].payload.color }} className="font-semibold">
        {payload[0].name}: {payload[0].value}
      </p>
    </div>
  );
};

export default function DistributionChart() {
  return (
    <Card className="p-5 w-full min-w-0">
      <div className="mb-4">
        <p className="text-sm font-bold text-white">User Distribution</p>
        <p className="text-xs text-slate-500">By role</p>
      </div>
      <div className="w-full h-[300px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={DISTRIBUTION_DATA}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={78}
              paddingAngle={4}
              dataKey="value"
              strokeWidth={0}
            >
              {DISTRIBUTION_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="flex justify-center gap-4 mt-2">
        {DISTRIBUTION_DATA.map((d) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
            <span className="text-xs text-slate-400">{d.name} ({d.value})</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
