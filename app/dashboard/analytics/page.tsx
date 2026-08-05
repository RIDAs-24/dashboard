
import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

const ChartSkeleton = () => (
  <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-white/5 animate-pulse rounded-2xl border border-white/10">
    <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
  </div>
);

const RevenueChart = dynamic(() => import('@/components/analytics/RevenueChart'), { ssr: false, loading: () => <ChartSkeleton /> });
const ActivityChart = dynamic(() => import('@/components/analytics/ActivityChart'), { ssr: false, loading: () => <ChartSkeleton /> });
const DistributionChart = dynamic(() => import('@/components/analytics/DistributionChart'), { ssr: false, loading: () => <ChartSkeleton /> });

export default function AnalyticsPage() {
  return (
      <div className="space-y-6">
        <p className="text-sm text-slate-400">
          Deep-dive charts across revenue, activity, and user distribution.
        </p>
        <div className="w-full min-w-0">
          <RevenueChart />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full min-w-0">
          <div className="w-full min-w-0">
            <ActivityChart />
          </div>
          <div className="w-full min-w-0">
            <DistributionChart />
          </div>
        </div>
    </div>
  );
}
