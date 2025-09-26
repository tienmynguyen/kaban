'use client';

import { fetchSettings, updateSettings } from '@/types/api';
import SectionWrapper from './SectionWrapper';
import { useEffect, useState } from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';

export default function UserPermissions() {
  const [role, setRole] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings().then((data) => {
      if (data.defaultRole) {
        setRole(data.defaultRole);
      }
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await updateSettings({ defaultRole: role });
    setSaving(false);
    alert('✅ Quyền mặc định đã được cập nhật');
  };

  return (
    <SectionWrapper
      title="🛡️ Quyền người dùng"
      description="Cài đặt quyền mặc định cho người dùng mới."
    >
      <div className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-lg backdrop-blur-md transition hover:shadow-xl">
        {/* Icon & Title */}
        <div className="flex items-center gap-3 mb-4">
          <ShieldCheckIcon className="w-8 h-8 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-800">Chọn quyền mặc định</h3>
        </div>

        {/* Select box */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        >
          <option value="" disabled>
            -- Chọn quyền --
          </option>
          <option value="Admin">👑 Admin</option>
          <option value="Manager">📋 Manager</option>
          <option value="Member">👤 Member</option>
        </select>

        {/* Save button */}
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
    </SectionWrapper>
  );
}
