'use client';

import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import Card from '@/components/ui/Card';

const TOGGLES = [
  { id: 'email',    label: 'Email notifications',      desc: 'Receive updates via email' },
  { id: 'browser',  label: 'Browser notifications',    desc: 'Push alerts in the browser' },
  { id: 'weekly',   label: 'Weekly digest',            desc: 'Summary every Monday morning' },
  { id: 'security', label: 'Security alerts',          desc: 'Logins from new devices' },
];

function Toggle({ checked, onChange, 'aria-label': ariaLabel }: { checked: boolean; onChange: () => void; 'aria-label': string }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 focus:outline-none ${
        checked ? 'bg-indigo-600' : 'bg-white/10'
      }`}
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
    >
      <span
        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function NotificationToggles() {
  const { addToast } = useToast();
  const [states, setStates] = useState<Record<string, boolean>>({
    email: true, browser: false, weekly: true, security: true,
  });

  const toggle = (id: string) => {
    const next = !states[id];
    setStates((s) => ({ ...s, [id]: next }));
    const label = TOGGLES.find((t) => t.id === id)?.label ?? id;
    addToast(`${label} ${next ? 'enabled' : 'disabled'}`, next ? 'success' : 'info');
  };

  return (
    <Card className="p-6 space-y-5">
      <p className="text-sm font-bold text-white">Notification Preferences</p>
      <div className="space-y-4">
        {TOGGLES.map(({ id, label, desc }) => (
          <div key={id} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">{label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
            </div>
            <Toggle checked={!!states[id]} onChange={() => toggle(id)} aria-label={label} />
          </div>
        ))}
      </div>
    </Card>
  );
}
