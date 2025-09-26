'use client';

import React, { useState, useEffect } from 'react';
import { PlusIcon, PencilIcon, TrashIcon, EllipsisVerticalIcon } from 'lucide-react';
import taskApiRequest from '@/apiRequest/task.api';
import { TaskStatus } from '@/types/task.type';
import { NewTaskType, UpdateTaskType } from '@/types/request/task.type';

interface Task {
  id: number;
  name: string;
  description: string;
  start: Date;
  end: Date;
  assignedTo?: string;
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
  const [newTask, setNewTask] = useState<Omit<NewTaskType, 'projectId'>>({
    name: '',
    description: '',
    start: new Date(),
    end: new Date(),
  });
  const [assignedTo, setAssignedTo] = useState<string>(''); 
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedTask, setEditedTask] = useState<UpdateTaskType>({});
  const [loading, setLoading] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const formatDate = (d: Date) => (d instanceof Date && !isNaN(d.getTime()) ? d.toLocaleDateString() : 'N/A');

  // 🔹 Load lại danh sách từ server
  const refreshTasks = async () => {
    try {
      const list = await taskApiRequest.getTasks(projectId);
      if (list.success) {
        const mapped: Task[] = list.data.tasks.map((t: any) => ({
          id: t.id,
          name: t.name || 'Untitled Task',
          description: t.description || '',
          start: new Date(t.start),
          end: new Date(t.end),
          assignedTo: t.userTasks?.[0]?.user?.name || '',
          status: t.status.toLowerCase() as TaskStatus,
        }));
        onTasksChange(mapped);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  useEffect(() => {
    refreshTasks();
  }, [projectId]);

  // 🔹 Add Task
  const handleAddTask = async () => {
    if (!newTask.name) return;
    setLoading(true);
    try {
      const payload = {
  name: newTask.name,
  description: newTask.description,
  start: newTask.start.toISOString(),
  end: newTask.end.toISOString(),
};

      console.log('Payload to createTask:', payload);

      const res = await taskApiRequest.createTask(projectId, payload);

      console.log('createTask response:', res);

      if (res.success) {
         await refreshTasks();
        const createdTask = res.data.task;

        // Gán user nếu hợp lệ
        if (assignedTo && !isNaN(Number(assignedTo))) {
          await taskApiRequest.assignTask(projectId, createdTask.id, {
            userId: Number(assignedTo),
          });
        }

        // Gán status
        if (status) {
          await taskApiRequest.changeTaskStatus(projectId, createdTask.id, { status });
        }

        await refreshTasks();
      } else {
        console.error('Failed to create task:', res.message);
      }
    } catch (err) {
      console.error('Error creating task:', err);
    } finally {
      setLoading(false);
      setNewTask({ name: '', description: '', start: new Date(), end: new Date() });
      setAssignedTo('');
      setStatus('todo');
      setIsAdding(false);
    }
  };

  // 🔹 Edit Task
  const handleEditTask = (id: number) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (taskToEdit) {
      setEditingId(id);
      setEditedTask({
        name: taskToEdit.name,
        description: taskToEdit.description,
        start: taskToEdit.start,
        end: taskToEdit.end,
      });
      setOpenMenuId(null);
    }
  };

  const handleSaveEdit = async (id: number) => {
    try {
      const payload: UpdateTaskType = Object.fromEntries(
        Object.entries(editedTask).filter(([_, v]) => v !== undefined)
      );

      await taskApiRequest.updateTask(projectId, id, payload);
      await refreshTasks();
      setEditingId(null);
    } catch (err) {
      console.error('Error saving edit:', err);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await taskApiRequest.deleteTask(projectId, id);
      await refreshTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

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
              placeholder="Task name"
              value={newTask.name}
              onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="date"
              value={newTask.start.toISOString().split('T')[0]}
              onChange={(e) => setNewTask({ ...newTask, start: new Date(e.target.value) })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="date"
              value={newTask.end.toISOString().split('T')[0]}
              onChange={(e) => setNewTask({ ...newTask, end: new Date(e.target.value) })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Assigned to (email)"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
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
                  value={editedTask.name || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, name: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded font-semibold"
                />
                <textarea
                  value={editedTask.description || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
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
  <h3 className="text-lg font-semibold text-gray-700">{task.name || 'Untitled Task'}</h3>
  <div className="flex gap-2">
    {/* Nút xóa task */}
    <button
      onClick={() => handleDeleteTask(task.id)}
      className="text-red-500 hover:text-red-700"
      title="Delete Task"
    >
      <TrashIcon className="h-5 w-5" />
    </button>

    {/* Nút menu khác */}
    <button
      className="text-gray-500 hover:text-gray-700"
      onClick={() => setOpenMenuId(openMenuId === task.id ? null : task.id)}
    >
      <EllipsisVerticalIcon className="h-5 w-5" />
    </button>
  </div>
</div>

                <p className="text-gray-600 mt-1">{task.description}</p>
                
                <p className="text-gray-600 mt-1">
                  <strong>Start:</strong> {formatDate(task.start)}
                </p>
                <p className="text-gray-600 mt-1">
                  <strong>End:</strong> {formatDate(task.end)}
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
