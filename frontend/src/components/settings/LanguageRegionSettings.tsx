'use client';

import SectionWrapper from '@/components/settings/SectionWrapper';
import { useState } from 'react';
import { GlobeAltIcon, ClockIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';

export default function LanguageRegionSettings() {
  const [language, setLanguage] = useState('');
  const [timezone, setTimezone] = useState('');
  const [dateFormat, setDateFormat] = useState('');

  const fieldClass =
    'flex items-center gap-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-xl px-4 py-3 shadow-sm hover:shadow-lg hover:border-blue-400 transition-all duration-300 focus-within:border-blue-500 focus-within:shadow-lg';

  return (
    <SectionWrapper title="Language & Region" description="Cấu hình ngôn ngữ và khu vực.">
      <div className="space-y-6 bg-gradient-to-b from-gray-50 to-gray-100 p-6 rounded-2xl shadow-lg">
        {/* Ngôn ngữ */}
        <div className={fieldClass}>
          <GlobeAltIcon className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-800"
          >
            <option value="">Chọn ngôn ngữ...</option>
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Múi giờ */}
        <div className={fieldClass}>
          <ClockIcon className="w-6 h-6 text-purple-500" />
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-800"
          >
            <option value="">Chọn múi giờ...</option>
            <option value="Asia/Ho_Chi_Minh">Asia/Ho Chi Minh (GMT+7)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>

        {/* Định dạng thời gian */}
        <div className={fieldClass}>
          <CalendarDaysIcon className="w-6 h-6 text-green-500" />
          <select
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-800"
          >
            <option value="">Chọn định dạng...</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>
      </div>
    </SectionWrapper>
  );
}
