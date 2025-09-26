'use client';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCalendarAlt,
  faUser,
  faProjectDiagram,
  faEdit,
  faTrashAlt,
} from '@fortawesome/free-solid-svg-icons';
import { faEdit as farEdit, faTrashAlt as farTrashAlt } from '@fortawesome/free-regular-svg-icons';
import { Task, Priority, Status } from '../../types/task';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onToggleComplete: (taskId: string, completed: boolean) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const priorityClasses = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
  };

  const statusClasses = {
    todo: 'bg-gray-100',
    'in-progress': 'bg-blue-100',
    done: 'bg-green-100',
  };

  const borderClasses = {
    high: 'border-l-4 border-red-500',
    medium: 'border-l-4 border-yellow-500',
    low: 'border-l-4 border-green-500',
  };

  return (
    <div
      className={`task-card p-4 hover:bg-gray-50 transition duration-150 ease-in-out ${borderClasses[task.priority]} ${statusClasses[task.status]}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <div className="mt-1">
            <input
              type="checkbox"
              checked={task.status === 'done'}
              onChange={(e) => onToggleComplete(task.id, e.target.checked)}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">{task.title}</h3>
              <span
                className={`px-2 py-1 text-xs font-semibold leading-none rounded-full ${priorityClasses[task.priority]}`}
              >
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-500">{task.description}</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="flex items-center text-gray-500">
                <FontAwesomeIcon icon={faCalendarAlt} className="mr-1" />
                Due: {task.dueDate}
              </span>
              <span className="flex items-center text-gray-500">
                <FontAwesomeIcon icon={faUser} className="mr-1" />
                {task.assignee.name}
              </span>
              <span className="flex items-center text-gray-500">
                <FontAwesomeIcon icon={faProjectDiagram} className="mr-1" />
                {task.project}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button onClick={() => onEdit(task)} className="text-gray-400 hover:text-gray-500">
            <FontAwesomeIcon icon={farEdit} />
          </button>
          <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-gray-500">
            <FontAwesomeIcon icon={farTrashAlt} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
