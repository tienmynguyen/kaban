'use client';

import { useState } from 'react';
import { Task } from '@/types/type';
import { Calendar, Download, List } from 'lucide-react';
import TaskBar from '@/components/timeline/taskbar';

const sampleTasks: Task[] = [
  {
    id: 1,
    title: 'Project Kickoff',
    type: 'milestone',
    start: '2025-06-01',
    end: '2025-06-01',
    assignee: '',
  },
  {
    id: 2,
    title: 'Design Phase',
    type: 'phase',
    start: '2025-06-01',
    end: '2025-06-30',
    assignee: '',
  },
  {
    id: 3,
    title: 'Wireframe Creation',
    type: 'task',
    start: '2025-06-01',
    end: '2025-06-10',
    assignee: 'Sarah',
  },
  {
    id: 4,
    title: 'UI Design',
    type: 'task',
    start: '2025-06-10',
    end: '2025-06-23',
    assignee: 'Mike',
  },
  {
    id: 5,
    title: 'Client Review',
    type: 'task',
    start: '2025-06-24',
    end: '2025-06-28',
    assignee: 'John',
  },
];

export default function Timeline() {
  const [view, setView] = useState<'list' | 'calendar'>('list');

  return (
    <div className="bg-white rounded-xl shadow p-6 border">
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-semibold">Project Timeline</div>
        <div className="flex gap-4">
          <button
            onClick={() => setView('list')}
            className="flex items-center gap-1 text-violet-600 hover:underline"
          >
            <List className="w-4 h-4" /> List
          </button>
          <button
            onClick={() => setView('calendar')}
            className="flex items-center gap-1 text-gray-700 hover:underline"
          >
            <Calendar className="w-4 h-4" /> Calendar
          </button>
          <button className="bg-violet-600 text-white px-3 py-1 rounded-md hover:bg-violet-700">
            <Download className="w-4 h-4 inline mr-1" /> Export
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {sampleTasks.map((task) => (
          <TaskBar key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
