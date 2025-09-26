'use client';

import SectionWrapper from './SectionWrapper';
import { ShieldExclamationIcon } from '@heroicons/react/24/outline';

export default function DangerZone() {
  const handleDelete = () => {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ dữ liệu hệ thống?')) {
      alert('Dữ liệu đã bị xóa (mock)!');
    }
  };

  return (
    <SectionWrapper
      title="Danger Zone"
      description="Thao tác nguy hiểm, cần cân nhắc kỹ trước khi thực hiện."
    >
      <div className="p-6 rounded-xl border border-red-300 bg-gradient-to-br from-red-50 via-white to-red-50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-100 rounded-full">
            <ShieldExclamationIcon className="w-8 h-8 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-red-800">Hành động nguy hiểm</h3>
            <p className="text-sm text-red-600">
              Xóa toàn bộ dữ liệu sẽ không thể hoàn tác. Vui lòng chắc chắn trước khi tiếp tục.
            </p>
          </div>
        </div>

        <hr className="my-4 border-red-200" />

        <button
          onClick={handleDelete}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all"
        >
          <ShieldExclamationIcon className="w-5 h-5" />
          Xóa toàn bộ dữ liệu
        </button>
      </div>
    </SectionWrapper>
  );
}
