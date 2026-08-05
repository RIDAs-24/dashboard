'use client';

import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ProfileCard() {
  const { addToast } = useToast();
  const [name, setName] = useState('Rida Sbai');
  const [email, setEmail] = useState('rida@example.com');

  const handleSave = () => addToast('Profile updated successfully', 'success');

  return (
    <Card className="p-6 space-y-5">
      <p className="text-sm font-bold text-white">Profile Settings</p>

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
          RS
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-slate-500">{email}</p>
          <Button size="sm" variant="outline" className="mt-2">Change Avatar</Button>
        </div>
      </div>

      {/* Fields */}
      <div className="space-y-3">
        {[
          { id: 'display-name', label: 'Display Name', value: name, setter: setName },
          { id: 'email-address', label: 'Email Address', value: email, setter: setEmail },
        ].map(({ id, label, value, setter }) => (
          <div key={id}>
            <label htmlFor={id} className="text-xs text-slate-500 font-medium block mb-1">{label}</label>
            <input
              id={id}
              value={value}
              onChange={(e) => setter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        ))}
      </div>

      <Button variant="primary" onClick={handleSave} className="w-full justify-center">
        Save Changes
      </Button>
    </Card>
  );
}
