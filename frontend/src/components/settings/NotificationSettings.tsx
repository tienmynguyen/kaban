'use client';

import { fetchSettings, updateSettings } from '@/types/api';
import { useState, useEffect } from 'react';
import SectionWrapper from '@/components/settings/SectionWrapper';
import { BellIcon, BellSlashIcon } from '@heroicons/react/24/solid';

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings().then((data) => {
      if (typeof data.notificationsEnabled === 'boolean') {
        setEnabled(data.notificationsEnabled);
      }
    });
  }, []);

  const handleToggle = async () => {
    setSaving(true);
    const newValue = !enabled;
    setEnabled(newValue);
    await updateSettings({ notificationsEnabled: newValue });
    setSaving(false);
  };

  return (
    <SectionWrapper title="🔔 Cài đặt thông báo" description="Bật hoặc tắt thông báo cho hệ thống.">
      <div className="bg-white/80 p-6 rounded-2xl border border-gray-100 shadow-lg backdrop-blur-md flex items-center justify-between">
        {/* Label & Icon */}
        <div className="flex items-center gap-3">
          {enabled ? (
            <BellIcon className="w-7 h-7 text-green-500" />
          ) : (
            <BellSlashIcon className="w-7 h-7 text-gray-400" />
          )}
          <span className="text-lg font-semibold">
            {enabled ? 'Thông báo đang bật' : 'Thông báo đang tắt'}
          </span>
        </div>

        {/* Toggle switch */}
        <button
          onClick={handleToggle}
          disabled={saving}
          className={`relative w-14 h-8 rounded-full transition-all duration-300 focus:outline-none shadow-inner ${
            enabled ? 'bg-green-500' : 'bg-gray-300'
          }`}
        >
          <span
            className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
              enabled ? 'translate-x-6' : ''
            }`}
          ></span>
        </button>
      </div>
    </SectionWrapper>
  );
}
