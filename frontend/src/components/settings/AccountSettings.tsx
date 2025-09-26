'use client';

import SectionWrapper from './SectionWrapper';
import { useState } from 'react';
import {
  ExclamationTriangleIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
} from '@heroicons/react/24/solid';

export default function AccountSettings() {
  const [password, setPassword] = useState('');
  const [twoFA, setTwoFA] = useState(false);
  const [error, setError] = useState('');

  const handleSavePassword = () => {
    if (!password.trim()) {
      setError('Vui lòng nhập mật khẩu mới.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    setError('');
  };

  const cardClass =
    'relative bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 group';

  const titleClass = 'flex items-center gap-3 text-lg font-semibold text-gray-900 mb-4';

  return (
    <SectionWrapper title="Account Settings" description="Quản lý thông tin tài khoản và bảo mật.">
      <div className="space-y-8 bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
        {/* Đổi mật khẩu */}
        <div className={cardClass}>
          <h3 className={titleClass}>
            <LockClosedIcon className="w-7 h-7 text-blue-600 group-hover:scale-110 group-hover:rotate-6 transition-transform" />
            Đổi mật khẩu
          </h3>
          <div className="space-y-3 relative">
            <div
              className={`flex items-center border rounded-lg overflow-hidden transition-all ${
                error
                  ? 'border-red-400 focus-within:border-red-500'
                  : 'border-gray-300 focus-within:border-blue-500'
              }`}
            >
              <span className="px-3 text-gray-500">
                <LockClosedIcon className="w-5 h-5" />
              </span>
              <input
                type="password"
                placeholder="Nhập mật khẩu mới"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 px-3 py-2 outline-none text-gray-900"
              />
            </div>
            {error && (
              <div className="absolute left-0 top-full mt-2 flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-md shadow-sm animate-fade-in">
                <ExclamationTriangleIcon className="w-4 h-4 text-red-600" />
                {error}
              </div>
            )}
            <button
              onClick={handleSavePassword}
              className="mt-2 inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-800 transition-all"
            >
              Lưu mật khẩu
            </button>
          </div>
        </div>

        {/* 2FA */}
        <div className={`${cardClass} flex items-center justify-between`}>
          <div>
            <h3 className="flex items-center gap-3 text-lg font-semibold text-gray-900">
              <ShieldCheckIcon className="w-7 h-7 text-green-600 group-hover:scale-110 group-hover:-rotate-6 transition-transform" />
              Xác thực 2 yếu tố (2FA)
            </h3>
            <p className="text-sm text-gray-500">Bảo vệ tài khoản bằng lớp bảo mật bổ sung.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={twoFA}
              onChange={(e) => setTwoFA(e.target.checked)}
            />
            <div
              className={`w-12 h-6 rounded-full transition-colors shadow-inner ${
                twoFA ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
                  twoFA ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </div>
          </label>
        </div>

        {/* Quản lý phiên đăng nhập */}
        <div className={cardClass}>
          <h3 className={titleClass}>
            <DevicePhoneMobileIcon className="w-7 h-7 text-red-600 group-hover:scale-110 group-hover:rotate-6 transition-transform" />
            Quản lý phiên đăng nhập
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Đăng xuất khỏi tất cả các thiết bị đã đăng nhập để bảo mật tài khoản.
          </p>
          <button className="w-full bg-gradient-to-r from-red-500 to-red-700 text-white px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg hover:from-red-600 hover:to-red-800 transition-all">
            Đăng xuất tất cả thiết bị
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-2px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out;
        }
      `}</style>
    </SectionWrapper>
  );
}
