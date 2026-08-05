'use client';

import { useState } from 'react';
import { Bell, Search, Sun, Moon, Menu } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useToast } from '@/context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';

const NOTIFS = [
  { id: 1, text: 'New user registered', time: '2m ago' },
  { id: 2, text: 'Revenue milestone: $80k', time: '1h ago' },
  { id: 3, text: 'Server load alert resolved', time: '3h ago' },
];

export default function Header({ title, onMenuClick }: { title: string; onMenuClick: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const [showNotifs, setShowNotifs] = useState(false);
  const [search, setSearch] = useState('');

  return (
    <header className="flex items-center justify-between px-4 lg:px-6 py-4 border-b border-white/8 bg-[#0a0a0f]/80 backdrop-blur-md sticky top-0 z-10 w-full">
      {/* Mobile Menu & Page title */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg lg:text-xl font-bold text-white truncate">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search…"
            aria-label="Search dashboard"
            className="pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 w-52 transition-all"
          />
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => { toggleTheme(); addToast(`Switched to ${theme === 'dark' ? 'light' : 'dark'} mode`, 'info'); }}
          className="p-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs((v) => !v)}
            className="relative p-2 rounded-xl bg-white/5 border border-white/8 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
          </button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-72 rounded-2xl bg-[#111118] border border-white/10 shadow-2xl overflow-hidden z-50"
              >
                <div className="px-4 py-3 border-b border-white/8">
                  <p className="text-sm font-semibold text-white">Notifications</p>
                </div>
                {NOTIFS.map((n) => (
                  <div key={n.id} className="px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
                    <p className="text-sm text-slate-300">{n.text}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{n.time}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
          RS
        </div>
      </div>
    </header>
  );
}
