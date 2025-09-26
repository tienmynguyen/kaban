import { Task } from '@/types';
import Image from 'next/image';

interface KanbanCardProps {
  task: Task;
  onDragStart: (id: string) => void;
}

const KanbanCard = ({ task, onDragStart }: KanbanCardProps) => {
  const priorityClasses = {
    high: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      border: 'border-red-500',
    },
    medium: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      border: 'border-yellow-500',
    },
    low: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      border: 'border-green-500',
    },
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-xs p-4 task-card priority-${task.priority} draggable`}
      draggable
      onDragStart={() => onDragStart(task.id)}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-800">{task.title}</h4>
        <div className="flex space-x-2">
          <span
            className={`${priorityClasses[task.priority].bg} ${priorityClasses[task.priority].text} text-xs font-medium px-2 py-0.5 rounded`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          <button className="text-gray-400 hover:text-gray-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-3">{task.description}</p>
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 text-gray-400 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-gray-500">
            {task.status === 'done' ? 'Completed: ' : 'Due: '}
            {task.dueDate}
          </span>
        </div>
        <div className="flex -space-x-2">
          {task.assignees.map((assignee) => (
            <Image
              key={assignee.id}
              className="w-6 h-6 rounded-full border-2 border-white"
              src={assignee.avatar}
              alt={assignee.name}
              width={24}
              height={24}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default KanbanCard;
