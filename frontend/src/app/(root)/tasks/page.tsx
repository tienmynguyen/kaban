'use client';

import React, { useState } from 'react';
import Head from 'next/head';
import Sidebar from '@/components/Sidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

import TaskFilters from '@/components/tasks/taskfilters';
import TaskStats from '@/components/tasks/taskstats';
import TaskCard from '@/components/tasks/taskcard';
import TaskModal from '@/components/tasks/taskmodel';
import BoardView from '@/components/tasks/boardview';

import { DropResult } from '@hello-pangea/dnd';
import { Task, Priority, Status } from '@/types/task';

const Home: React.FC = () => {
  const initialTasks: Task[] = [
    {
      id: '1',
      title: 'Implement user authentication',
      description: 'Create login and registration pages with JWT authentication',
      priority: 'high',
      status: 'todo',
      assignee: {
        id: 'sarah',
        name: 'Sarah Johnson',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      },
      dueDate: '2023-06-15',
      project: 'Website Redesign',
    },
    {
      id: '2',
      title: 'Design mobile app wireframes',
      description: 'Create wireframes for all main screens of the mobile application',
      priority: 'medium',
      status: 'in-progress',
      assignee: { id: 'mike', name: 'Mike Chen' },
      dueDate: '2023-06-20',
      project: 'Mobile App',
    },
    {
      id: '3',
      title: 'Update documentation',
      description: 'Update API documentation with the latest endpoints',
      priority: 'low',
      status: 'done',
      assignee: { id: 'alex', name: 'Alex Rodriguez' },
      dueDate: '2023-06-10',
      project: 'API Development',
    },
    {
      id: '4',
      title: 'Conduct user testing',
      description: 'Organize and conduct user testing sessions for the new feature',
      priority: 'medium',
      status: 'todo',
      assignee: { id: 'emma', name: 'Emma Watson' },
      dueDate: '2023-06-25',
      project: 'UX Research',
    },
  ];

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(initialTasks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');

  const [filters, setFilters] = useState({
    status: 'all',
    assignee: 'all',
    priority: 'all',
  });

  const applyFilters = () => {
    let result = [...tasks];
    if (filters.status !== 'all') result = result.filter((t) => t.status === filters.status);
    if (filters.assignee !== 'all')
      result = result.filter((t) => t.assignee.id === filters.assignee);
    if (filters.priority !== 'all') result = result.filter((t) => t.priority === filters.priority);
    setFilteredTasks(result);
  };

  const resetFilters = () => {
    setFilters({ status: 'all', assignee: 'all', priority: 'all' });
    setFilteredTasks(tasks);
  };

  const handleStatusChange = (status: string) => {
    setFilters((prev) => ({ ...prev, status }));
    applyFilters();
  };

  const handleAssigneeChange = (assignee: string) => {
    setFilters((prev) => ({ ...prev, assignee }));
    applyFilters();
  };

  const handlePriorityChange = (priority: string) => {
    setFilters((prev) => ({ ...prev, priority }));
    applyFilters();
  };

  const handleAddTask = () => {
    setCurrentTask(null);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setCurrentTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    const updated = tasks.filter((task) => task.id !== taskId);
    setTasks(updated);
    setFilteredTasks(updated);
  };

  const handleToggleComplete = (taskId: string, completed: boolean) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        if (completed) {
          return {
            ...task,
            statusBeforeDone: task.status,
            status: 'done',
          };
        } else {
          return {
            ...task,
            status: task.statusBeforeDone || 'todo',
            statusBeforeDone: undefined,
          };
        }
      }
      return task;
    });

    setTasks(updatedTasks as Task[]);
    setFilteredTasks(updatedTasks as Task[]);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id'>) => {
    const completeAssignee: Task['assignee'] = {
      ...taskData.assignee,
      avatar: taskData.assignee.avatar,
    };

    if (currentTask) {
      const updatedTasks: Task[] = tasks.map((task) =>
        task.id === currentTask.id
          ? {
              ...task,
              ...taskData,
              assignee: completeAssignee,
            }
          : task
      );

      setTasks(updatedTasks);
      setFilteredTasks(updatedTasks);
    } else {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        assignee: completeAssignee,
      };

      const updatedTasks: Task[] = [...tasks, newTask];

      setTasks(updatedTasks);
      setFilteredTasks(updatedTasks);
    }

    setIsModalOpen(false);
  };

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination || destination.droppableId === source.droppableId) return;

    const updated = tasks.map((task) =>
      task.id === draggableId ? { ...task, status: destination.droppableId as Status } : task
    );
    setTasks(updated);
    setFilteredTasks(updated);
  };

  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const doneCount = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className=" min-h-screen bg-gray-50">
      <Head>
        <title>Task Management Dashboard</title>
        <meta name="description" content="Task management dashboard built with Next.js" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Sidebar />

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className=" mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">Task Manager</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tasks..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-3 text-gray-400" />
            </div>
            <span className="text-sm font-medium">John Doe</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className=" mx-auto px-4 py-6">
        <TaskFilters
          onStatusChange={handleStatusChange}
          onAssigneeChange={handleAssigneeChange}
          onPriorityChange={handlePriorityChange}
          onResetFilters={resetFilters}
          onAddTask={handleAddTask}
        />

        <TaskStats todoCount={todoCount} inProgressCount={inProgressCount} doneCount={doneCount} />

        {/* View Toggle */}
        <div className="flex justify-end mb-4 space-x-2">
          <button
            className={`px-3 py-1 border rounded ${viewMode === 'list' ? 'bg-indigo-500 text-white' : 'bg-white'}`}
            onClick={() => setViewMode('list')}
          >
            List View
          </button>
          <button
            className={`px-3 py-1 border rounded ${viewMode === 'board' ? 'bg-indigo-500 text-white' : 'bg-white'}`}
            onClick={() => setViewMode('board')}
          >
            Board View
          </button>
        </div>

        {/* Task View */}
        {viewMode === 'list' ? (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-800">All Tasks</h2>
            </div>

            {/* Group tasks by status */}
            {['todo', 'in-progress', 'done'].map((status) => {
              const statusTasks = filteredTasks.filter((task) => task.status === status);
              const titleMap: Record<string, string> = {
                todo: 'To Do',
                'in-progress': 'In Progress',
                done: 'Done',
              };

              return (
                <div key={status} className="border-t border-gray-200">
                  <div className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold">
                    {titleMap[status]}
                  </div>
                  {statusTasks.length > 0 ? (
                    statusTasks.map((task) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onToggleComplete={handleToggleComplete}
                      />
                    ))
                  ) : (
                    <div className="p-4 text-gray-400 italic">No tasks</div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <BoardView
            tasks={filteredTasks}
            onDragEnd={handleDragEnd}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
            onAddTask={handleAddTask}
          />
        )}

        {/* Pagination */}
        <div className="mt-6 px-4 py-3 border-t border-gray-200 flex justify-between items-center text-sm text-gray-500">
          <span>
            Showing {filteredTasks.length} of {tasks.length} tasks
          </span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border rounded-md hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 border rounded-md bg-indigo-600 text-white">1</button>
            <button className="px-3 py-1 border rounded-md hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border rounded-md hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border rounded-md hover:bg-gray-50">Next</button>
          </div>
        </div>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={currentTask || undefined}
      />
    </div>
  );
};

export default Home;
