'use client';

import { fetchSettings, updateSettings } from '@/types/api';
import { useState, useEffect } from 'react';
import SectionWrapper from '@/components/settings/SectionWrapper';
import { SunIcon, MoonIcon, SwatchIcon } from '@heroicons/react/24/solid';

export default function ThemeSettings() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [primaryColor, setPrimaryColor] = useState('#3b82f6');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings().then((data) => {
      if (data.theme) setTheme(data.theme as 'light' | 'dark');
      if (data.primaryColor) setPrimaryColor(data.primaryColor);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await updateSettings({ theme, primaryColor });
    setSaving(false);
    alert('🎨 Theme settings saved');
  };

  return (
    <SectionWrapper title="🎨 Cài đặt giao diện" description="Chọn màu chủ đạo và chế độ sáng/tối.">
      <div className="bg-white/70 p-6 rounded-2xl border border-gray-100 shadow-lg backdrop-blur-md space-y-6">
        {/* Chế độ */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1 items-center gap-2">
            {theme === 'light' ? (
              <SunIcon className="w-5 h-5 text-yellow-500" />
            ) : (
              <MoonIcon className="w-5 h-5 text-indigo-500" />
            )}
            Chế độ
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
            className="w-full rounded-xl px-4 py-2 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition bg-white shadow-sm"
          >
            <option value="light">🌞 Sáng</option>
            <option value="dark">🌙 Tối</option>
          </select>
        </div>

        {/* Màu chủ đạo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1 items-center gap-2">
            <SwatchIcon className="w-5 h-5 text-pink-500" />
            Màu chủ đạo
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-16 h-10 border border-gray-300 rounded-lg cursor-pointer transition hover:scale-105"
            />
            <span
              className="px-3 py-1 rounded-lg border border-gray-200 shadow-sm text-sm"
              style={{ backgroundColor: primaryColor, color: '#fff' }}
            >
              {primaryColor}
            </span>
          </div>
        </div>

        {/* Nút lưu */}
        <div>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`mt-5 px-8 py-3 text-sm rounded-md font-medium text-white shadow-md transition-all ${
              saving ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {saving ? 'Đang lưu...' : '💾 Lưu'}
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}
