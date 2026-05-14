import DashboardShell from '@/components/layout/DashboardShell';
import KpiGrid from '@/components/overview/KpiGrid';
import RevenueChart from '@/components/analytics/RevenueChart';
import ActivityChart from '@/components/analytics/ActivityChart';
import DistributionChart from '@/components/analytics/DistributionChart';
import ActivityFeed from '@/components/notifications/ActivityFeed';

export default function DashboardPage() {
  return (
    <DashboardShell title="Overview">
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
    </DashboardShell>
  );
}
