'use client';
import { useState } from 'react';
import Head from 'next/head';
import Header from '@/components/dashboard/header';
import StatsCard from '@/components/dashboard/statscard';
import ProgressBar from '@/components/dashboard/progressbar';
import KanbanBoard from '@/components/dashboard/kanbanboard';
import { Column, Task } from '@/types';
import Sidebar from '@/components/Sidebar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Design new logo',
      description: 'Create logo variations for client approval',
      priority: 'low',
      dueDate: 'Jun 15',
      status: 'backlog',
      assignees: [
        {
          id: '1',
          name: 'Jane Smith',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        {
          id: '2',
          name: 'John Doe',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
      ],
    },
    {
      id: '2',
      title: 'Market research',
      description: 'Analyze competitors and market trends',
      priority: 'medium',
      dueDate: 'Jun 20',
      status: 'backlog',
      assignees: [
        {
          id: '3',
          name: 'Robert Johnson',
          avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
        },
      ],
    },
    {
      id: '3',
      title: 'Website redesign',
      description: 'Complete homepage and product pages redesign',
      priority: 'high',
      dueDate: 'Jun 10',
      status: 'todo',
      assignees: [
        {
          id: '4',
          name: 'Emily Davis',
          avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
        {
          id: '5',
          name: 'Michael Brown',
          avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
        },
      ],
    },
    {
      id: '4',
      title: 'Content strategy',
      description: 'Develop content plan for Q3 marketing',
      priority: 'medium',
      dueDate: 'Jun 12',
      status: 'todo',
      assignees: [
        {
          id: '1',
          name: 'Jane Smith',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
      ],
    },
    {
      id: '5',
      title: 'Mobile app development',
      description: 'Implement user authentication flow',
      priority: 'high',
      dueDate: 'Jun 8',
      status: 'in-progress',
      assignees: [
        {
          id: '2',
          name: 'John Doe',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
        {
          id: '4',
          name: 'Emily Davis',
          avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
      ],
    },
    {
      id: '6',
      title: 'SEO optimization',
      description: 'Optimize meta tags and page speed',
      priority: 'medium',
      dueDate: 'Jun 14',
      status: 'in-progress',
      assignees: [
        {
          id: '5',
          name: 'Michael Brown',
          avatar: 'https://randomuser.me/api/portraits/men/41.jpg',
        },
      ],
    },
    {
      id: '7',
      title: 'Social media setup',
      description: 'Create and connect all social media accounts',
      priority: 'low',
      dueDate: 'Jun 2',
      status: 'done',
      assignees: [
        {
          id: '1',
          name: 'Jane Smith',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
      ],
    },
    {
      id: '8',
      title: 'Brand guidelines',
      description: 'Finalize brand colors and typography',
      priority: 'medium',
      dueDate: 'May 28',
      status: 'done',
      assignees: [
        {
          id: '3',
          name: 'Robert Johnson',
          avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
        },
      ],
    },
  ]);

  const columns: Column[] = [
    { id: 'backlog', title: 'Backlog', status: 'backlog' },
    { id: 'todo', title: 'To Do', status: 'todo' },
    { id: 'in-progress', title: 'In Progress', status: 'in-progress' },
    { id: 'done', title: 'Done', status: 'done' },
  ];

  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDraggedTaskId(id);
  };

  const handleDragOver = (e: React.DragEvent, status: Column['status']) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: Column['status']) => {
    e.preventDefault();
    if (!draggedTaskId) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === draggedTaskId ? { ...task, status } : task))
    );
    setDraggedTaskId(null);
  };

  return (
    <div className="  top-0 flex flex-col h-screen bg-gray-50">
      <Head>
        <title>Project Kanban Dashboard</title>
        <meta name="description" content="Project management dashboard" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Sidebar />
      <Header />

      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
              <p className="text-gray-600">Manage your projects efficiently with Kanban</p>
            </div>
            <div className="mt-4 md:mt-0 flex space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
                Filter
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <StatsCard
              title="My Projects"
              value="12"
              description="5 active, 3 on hold"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
              color="indigo"
            />
            <StatsCard
              title="My Tasks"
              value="18"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              }
              color="blue"
              progress={45}
            />
            <StatsCard
              title="Completed"
              value="8/18"
              description="+2 this week"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              color="green"
            />
            <StatsCard
              title="Overdue Tasks"
              value="3"
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
              color="purple"
              description="Due this week"
            />
          </div>

          {/* Project Progress */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Project Progress</h3>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm bg-indigo-50 text-indigo-600 rounded-md hover:bg-indigo-100">
                  This Month
                </button>
                <button className="px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200">
                  All Projects
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ProgressBar title="Website Redesign" progress={65} color="indigo" />
              <ProgressBar title="Mobile App" progress={42} color="blue" />
              <ProgressBar title="Marketing" progress={88} color="green" />
            </div>
          </div>

          {/* Task Status Overview */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Task Status Overview</h3>
              <button className="text-indigo-600 text-sm font-medium hover:text-indigo-800">
                View Details
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg bg-blue-50">
                <p className="text-sm text-blue-600 font-medium">To Do</p>
                <p className="text-xl font-bold text-gray-800">5</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-yellow-50">
                <p className="text-sm text-yellow-600 font-medium">In Progress</p>
                <p className="text-xl font-bold text-gray-800">8</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-green-50">
                <p className="text-sm text-green-600 font-medium">Completed</p>
                <p className="text-xl font-bold text-gray-800">12</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-red-50">
                <p className="text-sm text-red-600 font-medium">Overdue</p>
                <p className="text-xl font-bold text-gray-800">3</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Tasks per Project</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { project: 'Web Redesign', tasks: 12 },
                  { project: 'Mobile App', tasks: 8 },
                  { project: 'AI Research', tasks: 15 },
                  { project: 'Backend Refactor', tasks: 6 },
                ]}
                margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="project" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#d1d5db' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="tasks" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Kanban Board */}
          <KanbanBoard
            columns={columns}
            tasks={tasks}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          />
        </div>
      </main>
    </div>
  );
}
