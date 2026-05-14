'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { USERS, type User } from '@/lib/data';
import { useDebounce } from '@/hooks/useDebounce';
import UserFilters from './UserFilters';
import UserRow from './UserRow';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const PAGE_SIZE = 6;
type Status = 'all' | 'active' | 'inactive' | 'banned';

export default function UsersTable() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<Status>('all');
  const [page, setPage] = useState(1);

  // useDebounce delays the filter until the user stops typing
  const debouncedSearch = useDebounce(search, 250);

  // useMemo: only re-filters when search or status changes
  const filtered = useMemo<User[]>(() => {
    const q = debouncedSearch.toLowerCase();
    return USERS.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchStatus = status === 'all' || u.status === status;
      return matchSearch && matchStatus;
    });
  }, [debouncedSearch, status]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset to page 1 whenever filter changes
  const handleSearch = (v: string) => { setSearch(v); setPage(1); };
  const handleStatus = (v: Status) => { setStatus(v); setPage(1); };

  return (
    <Card className="overflow-hidden">
      {/* Filters */}
      <div className="p-4 border-b border-white/8">
        <UserFilters search={search} onSearch={handleSearch} status={status} onStatus={handleStatus} />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/8">
              {['User', 'Role', 'Status', 'Joined', 'Revenue', 'Actions'].map((h) => (
                <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-slate-600">
                    No users match your filter.
                  </td>
                </tr>
              ) : (
                paginated.map((user, i) => (
                  <UserRow key={user.id} user={user} index={i} />
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-white/8">
        <p className="text-xs text-slate-500">
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </p>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-xs text-slate-400 px-2">{page} / {totalPages || 1}</span>
          <Button size="sm" variant="ghost" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
