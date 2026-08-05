'use client';

import { motion } from 'framer-motion';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import type { User } from '@/lib/data';
import { useToast } from '@/context/ToastContext';

interface Props {
  user: User;
  index: number;
}

export default function UserRow({ user, index }: Props) {
  const { addToast } = useToast();

  return (
    <motion.tr
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      className="border-b border-white/5 hover:bg-white/3 transition-colors group"
    >
      {/* Avatar + name */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user.avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{user.name}</p>
            <p className="text-xs text-slate-500">{user.email}</p>
          </div>
        </div>
      </td>

      <td className="py-3 px-4"><Badge value={user.role} /></td>
      <td className="py-3 px-4"><Badge value={user.status} /></td>

      <td className="py-3 px-4 text-sm text-slate-400">
        {new Date(user.joined).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
      </td>

      <td className="py-3 px-4 text-sm text-slate-300 font-medium">
        ${user.revenue.toLocaleString()}
      </td>

      {/* Actions */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
          <Button size="sm" variant="ghost" onClick={() => addToast(`Viewing ${user.name}`, 'info')} aria-label={`View ${user.name}`}>
            <Eye className="w-3.5 h-3.5" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => addToast(`Editing ${user.name}`, 'info')} aria-label={`Edit ${user.name}`}>
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button size="sm" variant="danger" onClick={() => addToast(`Deleted ${user.name}`, 'error')} aria-label={`Delete ${user.name}`}>
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </td>
    </motion.tr>
  );
}
