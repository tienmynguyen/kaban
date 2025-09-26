'use client';

import { ShieldCheckIcon, DocumentTextIcon, EyeIcon } from '@heroicons/react/24/solid';
import SectionWrapper from '@/components/settings/SectionWrapper';

export default function SecurityPrivacySettings() {
  return (
    <SectionWrapper
      title="🔒 Security & Privacy"
      description="Cài đặt bảo mật và quyền riêng tư cho hệ thống."
    >
      <div className="space-y-6">
        {/* Hạn chế IP */}
        <div className="p-5 rounded-2xl bg-white border border-transparent bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheckIcon className="w-6 h-6 text-blue-500" />
            <h3 className="font-semibold text-gray-800">Hạn chế IP</h3>
          </div>
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-400 transition-all">
            <span className="px-3 text-gray-400">🌐</span>
            <input
              type="text"
              placeholder="Nhập địa chỉ IP cho phép..."
              className="flex-1 px-3 py-2 outline-none"
            />
          </div>
        </div>

        {/* Nhật ký hoạt động */}
        <div className="p-5 rounded-2xl bg-white border border-transparent bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <EyeIcon className="w-6 h-6 text-purple-500" />
            <h3 className="font-semibold text-gray-800">Nhật ký hoạt động</h3>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 transition-all">
            📜 Xem nhật ký
          </button>
        </div>

        {/* Chính sách quyền riêng tư */}
        <div className="p-5 rounded-2xl bg-white border border-transparent bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
          <div className="flex items-center gap-2 mb-3">
            <DocumentTextIcon className="w-6 h-6 text-green-500" />
            <h3 className="font-semibold text-gray-800">Chính sách quyền riêng tư</h3>
          </div>
          <textarea
            placeholder="Nhập nội dung chính sách..."
            className="border border-gray-300 rounded-lg w-full h-32 px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
