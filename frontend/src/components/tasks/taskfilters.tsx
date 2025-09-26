'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faRedo, faPlus } from '@fortawesome/free-solid-svg-icons';

interface TaskFiltersProps {
  onStatusChange: (status: string) => void;
  onAssigneeChange: (assignee: string) => void;
  onPriorityChange: (priority: string) => void;
  onResetFilters: () => void;
  onAddTask: () => void;
}

const TaskFilters: React.FC<TaskFiltersProps> = ({
  onStatusChange,
  onAssigneeChange,
  onPriorityChange,
  onResetFilters,
  onAddTask,
}) => {
  return (
    <div className="mb-6 bg-white p-4 rounded-lg shadow">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <select
              onChange={(e) => onStatusChange(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
            </div>
          </div>

          <div className="relative">
            <select
              onChange={(e) => onAssigneeChange(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Assignees</option>
              <option value="sarah">Sarah Johnson</option>
              <option value="mike">Mike Chen</option>
              <option value="alex">Alex Rodriguez</option>
              <option value="emma">Emma Watson</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
            </div>
          </div>

          <div className="relative">
            <select
              onChange={(e) => onPriorityChange(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <FontAwesomeIcon icon={faChevronDown} className="text-xs" />
            </div>
          </div>

          <button
            onClick={onResetFilters}
            className="text-sm text-indigo-600 hover:text-indigo-800"
          >
            <FontAwesomeIcon icon={faRedo} className="mr-1" /> Reset
          </button>
        </div>

        <button
          onClick={onAddTask}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center"
        >
          <FontAwesomeIcon icon={faPlus} className="mr-2" /> Add Task
        </button>
      </div>
    </div>
  );
};

export default TaskFilters;
