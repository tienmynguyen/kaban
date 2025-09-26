import { ReactNode } from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  description?: string;
  icon: ReactNode;
  color: string;
  progress?: number;
}

const StatsCard = ({ title, value, description, icon, color, progress }: StatsCardProps) => {
  const colorClasses = {
    indigo: {
      bg: 'bg-indigo-100',
      text: 'text-indigo-600',
      border: 'border-indigo-500',
      progress: 'bg-indigo-600',
    },
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-600',
      border: 'border-blue-500',
      progress: 'bg-blue-600',
    },
    green: {
      bg: 'bg-green-100',
      text: 'text-green-600',
      border: 'border-green-500',
      progress: 'bg-green-600',
    },
    purple: {
      bg: 'bg-purple-100',
      text: 'text-purple-600',
      border: 'border-purple-500',
      progress: 'bg-purple-600',
    },
  };

  return (
    <div
      className={`bg-white p-4 rounded-lg shadow-sm border-l-4 ${colorClasses[color as keyof typeof colorClasses].border}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          {progress !== undefined ? (
            <div className="flex items-center mt-1">
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full ${colorClasses[color as keyof typeof colorClasses].progress}`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <span className="text-xs text-gray-500 ml-2">{progress}%</span>
            </div>
          ) : (
            description && <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
        <div
          className={`p-3 rounded-full ${colorClasses[color as keyof typeof colorClasses].bg} ${colorClasses[color as keyof typeof colorClasses].text}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
