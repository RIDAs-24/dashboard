import DashboardShell from '@/components/layout/DashboardShell';
import UsersTable from '@/components/users/UsersTable';

export default function UsersPage() {
  return (
    <DashboardShell title="Users">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-slate-400">
            Manage your team members, roles, and account status.
          </p>
        </div>
        <UsersTable />
      </div>
    </DashboardShell>
  );
}
