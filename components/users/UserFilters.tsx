'use client';

import { Search, SlidersHorizontal } from 'lucide-react';

type Status = 'all' | 'active' | 'inactive' | 'banned';

interface Props {
  search: string;
  onSearch: (v: string) => void;
  status: Status;
  onStatus: (v: Status) => void;
}

const STATUS_OPTIONS: Status[] = ['all', 'active', 'inactive', 'banned'];

export default function UserFilters({ search, onSearch, status, onStatus }: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search users by name or email…"
          aria-label="Search users"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
        />
      </div>

      {/* Status filter */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
        <SlidersHorizontal className="w-4 h-4 text-slate-500 ml-2" />
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => onStatus(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
              status === s
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
