import DashboardShell from '@/components/layout/DashboardShell';
import RevenueChart from '@/components/analytics/RevenueChart';
import ActivityChart from '@/components/analytics/ActivityChart';
import DistributionChart from '@/components/analytics/DistributionChart';

export default function AnalyticsPage() {
  return (
    <DashboardShell title="Analytics">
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
    </DashboardShell>
  );
}
