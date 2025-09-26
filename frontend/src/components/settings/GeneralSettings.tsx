'use client';

import { fetchSettings, updateSettings } from '@/types/api';
import { useState, useEffect } from 'react';
import SectionWrapper from '@/components/settings/SectionWrapper';
import {
  ExclamationTriangleIcon,
  PhotoIcon,
  PencilSquareIcon,
  ChatBubbleBottomCenterTextIcon,
} from '@heroicons/react/24/solid';

export default function GeneralSettings() {
  const [systemName, setSystemName] = useState('');
  const [description, setDescription] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSettings().then((data) => {
      if (data?.systemName) setSystemName(data.systemName);
      if (data?.description) setDescription(data.description);
      if (data?.logoUrl) setLogoUrl(data.logoUrl);
    });
  }, []);

  const handleSave = async () => {
    if (!systemName.trim()) {
      setError('Tên hệ thống không được để trống.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    setError('');
    await updateSettings({ systemName, description, logoUrl });
    alert('🎉 Cài đặt đã được cập nhật!');
  };
  const [saving, setSaving] = useState(false);

  return (
    <SectionWrapper
      title="⚙️ Cài đặt chung"
      description="Tùy chỉnh tên, mô tả và logo hệ thống của bạn."
    >
      <div className="space-y-6 bg-white/70 p-6 rounded-2xl border border-gray-100 shadow-lg backdrop-blur-md">
        {/* Tên hệ thống */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1 items-center gap-2">
            <PencilSquareIcon className="w-5 h-5 text-blue-500" />
            Tên hệ thống <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={systemName}
            onChange={(e) => setSystemName(e.target.value)}
            placeholder="VD: Hệ thống quản lý bán hàng"
            className={`w-full rounded-xl px-4 py-2 text-gray-900 transition border ${
              error ? 'border-red-400' : 'border-gray-200'
            } focus:outline-none focus:border-transparent focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
          />
          {error && (
            <div className="mt-2 flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
              <ExclamationTriangleIcon className="w-4 h-4" />
              {error}
            </div>
          )}
        </div>

        {/* Mô tả */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1 items-center gap-2">
            <ChatBubbleBottomCenterTextIcon className="w-5 h-5 text-green-500" />
            Mô tả
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Nhập mô tả chi tiết về hệ thống..."
            className="w-full border border-gray-200 rounded-xl px-4 py-2 text-gray-900 focus:outline-none focus:border-transparent focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
            rows={4}
          />
        </div>

        {/* Logo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1 items-center gap-2">
            <PhotoIcon className="w-5 h-5 text-purple-500" />
            Logo (URL)
          </label>
          <input
            type="text"
            value={logoUrl}
            onChange={(e) => setLogoUrl(e.target.value)}
            placeholder="https://example.com/logo.png"
            className="w-full border border-gray-200 rounded-xl px-4 py-2 text-gray-900 focus:outline-none focus:border-transparent focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition"
          />
          {logoUrl && (
            <div className="mt-3 p-2 inline-block rounded-xl border border-purple-200 shadow-md bg-white">
              {/* <img
                src={logoUrl}
                alt="Logo preview"
                className="h-20 rounded-lg object-contain hover:scale-105 transition-transform"
              /> */}
            </div>
          )}
        </div>

        {/* Nút lưu */}
        <div>
          {/* <button
            onClick={handleSave}
            className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white px-6 py-2.5 rounded-xl shadow hover:opacity-90 hover:scale-105 transition-all"
          >
            💾 Lưu thay đổi
          </button> */}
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
