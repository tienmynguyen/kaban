'use client';

import React, { useState } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, EllipsisVerticalIcon } from 'lucide-react';
import taskApiRequest from '@/apiRequest/task.api';
import { TaskStatus } from '@/types/task.type';

interface Task {
  id: number;
  title: string;
  assignedTo?: string; 
  dueDate: string;
  status: TaskStatus;
}

interface TasksProps {
  projectId: number;
  tasks: Task[];
  onTasksChange: (updatedTasks: Task[]) => void;
}

const statusColors: Record<TaskStatus, string> = {
  todo: 'bg-gray-200 text-gray-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
};

const statusOptions = [
  { value: 'todo', label: 'Todo' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const Tasks: React.FC<TasksProps> = ({ projectId, tasks, onTasksChange }) => {
  const [newTask, setNewTask] = useState<Omit<Task, 'id'>>({
    title: '',
    assignedTo: '',
    dueDate: '',
    status: 'todo',
  });
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTask, setEditedTask] = useState<Partial<Task>>({});
  const [loading, setLoading] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  // 🔹 Load lại danh sách từ server
  // 🔹 Load lại danh sách từ server
const refreshTasks = async () => {
  const list = await taskApiRequest.getTasks(projectId);
  if (list.success) {
    const mapped = list.data.tasks.map((t: any) => ({
      id: t.id,
      title: t.name,
      assignedTo: t.assignedTo || '',
      dueDate: new Date(t.end).toLocaleDateString(),
      status: t.status.toLowerCase() as TaskStatus,
    }));
    onTasksChange(mapped);
  }
};


  // 🔹 Add Task
  const handleAddTask = async () => {
    if (!newTask.title || !newTask.dueDate) return;
    setLoading(true);
    try {
      const res = await taskApiRequest.createTask(projectId, {
        title: newTask.title,
        dueDate: newTask.dueDate,
        status: newTask.status,
        projectId,
      });

      if (res.success) {
        const createdTask = res.data.task; // ✅ đúng với API

        if (newTask.assignedTo) {
          await taskApiRequest.assignTask(projectId, createdTask.id, {
            userId: Number(newTask.assignedTo),
          });
        }

        await refreshTasks();
      }
    } catch (err) {
      console.error('Error creating task:', err);
    } finally {
      setLoading(false);
      setNewTask({ title: '', assignedTo: '', dueDate: '', status: 'todo' });
      setIsAdding(false);
    }
  };

  // 🔹 Edit Task
  const handleEditTask = (id: number) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (taskToEdit) {
      setEditingId(id);
      setEditedTask({ ...taskToEdit });
      setOpenMenuId(null);
    }
  };

  const handleSaveEdit = async (id: number) => {
    try {
      // Bỏ field undefined để tránh Prisma lỗi
      const payload = Object.fromEntries(
        Object.entries(editedTask).filter(([_, v]) => v !== undefined)
      );

      await taskApiRequest.updateTask(projectId, id, payload);

      if (editedTask.assignedTo) {
        await taskApiRequest.assignTask(projectId, id, {
          userId: Number(editedTask.assignedTo),
        });
      }

      await refreshTasks();
      setEditingId(null);
    } catch (err) {
      console.error('Error saving edit:', err);
    }
  };

  // 🔹 Delete Task
  const handleDeleteTask = async (id: number) => {
    try {
      await taskApiRequest.deleteTask(projectId, id);
      await refreshTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // 🔹 Change Status
  const handleStatusChange = async (id: number, status: TaskStatus) => {
    try {
      await taskApiRequest.changeTaskStatus(projectId, id, { status });
      await refreshTasks();
    } catch (err) {
      console.error('Error changing task status:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tasks</h1>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* Add Task Form */}
      {isAdding && (
        <div className="mb-6 p-4 border border-gray-200 rounded-lg">
          <h3 className="font-medium mb-3">Add New Task</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Assigned to (userId)"
              value={newTask.assignedTo}
              onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <select
              value={newTask.status}
              onChange={(e) => setNewTask({ ...newTask, status: e.target.value as TaskStatus })}
              className="w-full p-2 border border-gray-300 rounded"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsAdding(false)}
                className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                disabled={loading}
                className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {loading ? 'Adding...' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div key={task.id} className="border border-gray-200 rounded-lg p-4 relative">
            {editingId === task.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editedTask.title || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded font-semibold"
                />
                <input
                  type="text"
                  value={editedTask.assignedTo || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, assignedTo: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded"
                />
                <input
                  type="date"
                  value={editedTask.dueDate || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveEdit(task.id)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-700">{task.title}</h3>
                  <div className="relative">
                    <button
                      className="text-gray-500 hover:text-gray-700"
                      onClick={() => setOpenMenuId(openMenuId === task.id ? null : task.id)}
                    >
                      <EllipsisVerticalIcon className="h-5 w-5" />
                    </button>
                    {openMenuId === task.id && (
                      <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                        <button
                          onClick={() => handleEditTask(task.id)}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                        >
                          <PencilIcon className="h-4 w-4 mr-2" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task.id)}
                          className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 w-full text-left"
                        >
                          <TrashIcon className="h-4 w-4 mr-2" />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-gray-600 mt-1">Assigned to: {task.assignedTo || 'N/A'}</p>
                <p className="text-gray-600 mt-1">
                  <strong>Due:</strong> {task.dueDate}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value as TaskStatus)}
                    className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[task.status]}`}
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
