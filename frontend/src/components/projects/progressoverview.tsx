import React from 'react';

interface ProgressItem {
  name: string;
  progress: number;
}

interface ProgressOverviewProps {
  title: string;
  items: ProgressItem[];
}

const ProgressOverview: React.FC<ProgressOverviewProps> = ({ title, items }) => {
  const colors = ['bg-blue-600', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-purple-500'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>

      {items.map((item, index) => {
        const colorClass = colors[index % colors.length];
        return (
          <div key={index} className="mb-4">
            <div className="flex justify-between mb-1">
              <span className="text-gray-700">{item.name}</span>
              <span className="text-gray-600">{item.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className={`${colorClass} h-2.5 rounded-full`}
                style={{ width: `${item.progress}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProgressOverview;
