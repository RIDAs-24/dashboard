import KpiCard from './KpiCard';
import { KPI_DATA } from '@/lib/data';

export default function KpiGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {KPI_DATA.map((kpi, i) => (
        <KpiCard key={kpi.label} {...kpi} delay={i * 0.08} />
      ))}
    </div>
  );
}
