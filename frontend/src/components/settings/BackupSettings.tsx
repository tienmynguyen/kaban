'use client';

import SectionWrapper from './SectionWrapper';

export default function BackupSettings() {
  const handleExport = () => {
    alert('Dữ liệu đã được xuất!');
  };

  const handleImport = () => {
    alert('Tính năng nhập dữ liệu đang phát triển.');
  };

  return (
    <SectionWrapper title="Backup & Data" description="Xuất hoặc nhập dữ liệu hệ thống.">
      <div className="flex gap-4">
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-5 py-2 rounded-full 
            bg-gradient-to-r from-green-500 to-green-600 text-white font-medium 
            shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
        >
          📤 Xuất dữ liệu
        </button>

        <button
          onClick={handleImport}
          className="flex items-center gap-2 px-5 py-2 rounded-full 
            bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-medium 
            shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
        >
          📥 Nhập dữ liệu
        </button>
      </div>
    </SectionWrapper>
  );
}
