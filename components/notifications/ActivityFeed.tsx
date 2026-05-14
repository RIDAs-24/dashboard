import { ACTIVITY_FEED } from '@/lib/data';
import Card from '@/components/ui/Card';
import { PlusCircle, Edit3, Trash2, LogIn } from 'lucide-react';

const TYPE_ICON = {
  create: <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />,
  update: <Edit3 className="w-3.5 h-3.5 text-indigo-400" />,
  delete: <Trash2 className="w-3.5 h-3.5 text-red-400" />,
  login:  <LogIn className="w-3.5 h-3.5 text-amber-400" />,
};

const TYPE_DOT = {
  create: 'bg-emerald-400',
  update: 'bg-indigo-400',
  delete: 'bg-red-400',
  login:  'bg-amber-400',
};

export default function ActivityFeed() {
  return (
    <Card className="p-5">
      <p className="text-sm font-bold text-white mb-4">Recent Activity</p>
      <div className="space-y-4">
        {ACTIVITY_FEED.map((item) => (
          <div key={item.id} className="flex items-start gap-3">
            {/* Timeline dot */}
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <div className={`w-2.5 h-2.5 rounded-full ${TYPE_DOT[item.type]} shrink-0`} />
              <div className="w-px flex-1 bg-white/8 min-h-[16px]" />
            </div>
            <div className="flex-1 min-w-0 pb-1">
              <p className="text-sm text-white font-medium truncate">{item.user}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.action}</p>
              <p className="text-xs text-slate-600 mt-1">{item.time}</p>
            </div>
            <div className="pt-0.5">{TYPE_ICON[item.type]}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
