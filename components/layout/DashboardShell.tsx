import Sidebar from './Sidebar';
import Header from './Header';

interface Props {
  children: React.ReactNode;
  title: string;
}

export default function DashboardShell({ children, title }: Props) {
  return (
    <div className="flex h-screen bg-[#07070d] text-white overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-auto">
        <Header title={title} />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
