'use client';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTasks, faSpinner, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

interface TaskStatsProps {
  todoCount: number;
  inProgressCount: number;
  doneCount: number;
}

const TaskStats: React.FC<TaskStatsProps> = ({ todoCount, inProgressCount, doneCount }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">To Do</p>
            <p className="text-2xl font-semibold text-gray-800">{todoCount}</p>
          </div>
          <div className="p-3 rounded-full bg-indigo-100 text-indigo-600">
            <FontAwesomeIcon icon={faTasks} />
          </div>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">In Progress</p>
            <p className="text-2xl font-semibold text-gray-800">{inProgressCount}</p>
          </div>
          <div className="p-3 rounded-full bg-blue-100 text-blue-600">
            <FontAwesomeIcon icon={faSpinner} className="animate-spin" />
          </div>
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <p className="text-2xl font-semibold text-gray-800">{doneCount}</p>
          </div>
          <div className="p-3 rounded-full bg-green-100 text-green-600">
            <FontAwesomeIcon icon={faCheckCircle} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;
