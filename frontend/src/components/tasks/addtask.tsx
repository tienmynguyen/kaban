'use client';

import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

type Props = {
  onClose: () => void;
};

export default function CreateTaskModal({ onClose }: Props) {
  const [form, setForm] = useState({
    taskName: '',
    description: '',
    taskStatus: '',
    deadline: '',
    timeStart: '',
    timeEnd: '',
    projectId: '',
  });

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    modalRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('✅ Task Created:', form);
    onClose(); // đóng modal sau khi submit
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/40 transition-opacity duration-300">
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-2xl bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-2xl border border-blue-200"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center"> Create New Task</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="taskName"
            value={form.taskName}
            onChange={handleChange}
            placeholder="Task Name"
            required
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            required
            rows={3}
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          />

          <select
            name="taskStatus"
            value={form.taskStatus}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Select Status --</option>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="datetime-local"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              name="projectId"
              value={form.projectId}
              onChange={handleChange}
              placeholder="Project ID"
              required
              className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="datetime-local"
              name="timeStart"
              value={form.timeStart}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="datetime-local"
              name="timeEnd"
              value={form.timeEnd}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-md"
          >
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}
