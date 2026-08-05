import dynamic from 'next/dynamic';
import KpiGrid from '@/components/overview/KpiGrid';
import ActivityFeed from '@/components/notifications/ActivityFeed';
import { Loader2 } from 'lucide-react';

const ChartSkeleton = () => (
  <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-white/5 animate-pulse rounded-2xl border border-white/10">
    <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
  </div>
);

const RevenueChart = dynamic(() => import('@/components/analytics/RevenueChart'), { ssr: false, loading: () => <ChartSkeleton /> });
const ActivityChart = dynamic(() => import('@/components/analytics/ActivityChart'), { ssr: false, loading: () => <ChartSkeleton /> });
const DistributionChart = dynamic(() => import('@/components/analytics/DistributionChart'), { ssr: false, loading: () => <ChartSkeleton /> });

export default function DashboardPage() {
  return (
      <div className="space-y-6">
        {/* KPI row */}
        <KpiGrid />

        {/* Bento grid — main analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 w-full min-w-0">
            <RevenueChart />
          </div>
          <div className="w-full min-w-0">
            <DistributionChart />
          </div>
        </div>

        {/* Secondary row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 w-full min-w-0">
            <ActivityChart />
          </div>
          <div className="w-full min-w-0">
            <ActivityFeed />
          </div>
        </div>
    </div>
  );
}
