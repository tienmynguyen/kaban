interface ProgressBarProps {
  title: string;
  progress: number;
  color: 'indigo' | 'blue' | 'green';
}

const ProgressBar = ({ title, progress, color }: ProgressBarProps) => {
  const colorClasses = {
    indigo: 'bg-indigo-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">{title}</span>
        <span className={`text-sm font-medium ${colorClasses[color as keyof typeof colorClasses]}`}>
          {progress}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${colorClasses[color as keyof typeof colorClasses]}`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
