'use client';

import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AddMemberModal({ isOpen, onClose }: Props) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Project Manager');
  const [error, setError] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    modalRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const handleInvite = () => {
    if (!email.trim()) return setError('Email is required');
    if (!/\S+@\S+\.\S+/.test(email)) return setError('Please enter a valid email');

    console.log('Invite:', { email, role });
    setEmail('');
    setRole('Project Manager');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/40 transition-opacity duration-300">
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-2xl border border-blue-200"
        tabIndex={-1}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center"> Manage Members</h2>

        <div className="space-y-5">
          <input
            type="email"
            value={email}
            placeholder="Enter member email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500"
          >
            <option value="Project Manager">Project Manager</option>
            <option value="Frontend Lead">Frontend Lead</option>
            <option value="Backend Lead">Backend Lead</option>
            <option value="UI/UX Designer">UI/UX Designer</option>
            <option value="Developer">Developer</option>
            <option value="QA Engineer">QA Engineer</option>
          </select>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            onClick={handleInvite}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-md"
          >
            Invite Member
          </button>
        </div>

        {/* Member list */}
        <div className="mt-8">
          <p className="text-sm font-medium text-blue-900 mb-2">Current Members (3)</p>
          <ul className="space-y-2">
            {[
              { name: 'John Doe', role: 'Project Manager' },
              { name: 'Jane Smith', role: 'Frontend Lead' },
              { name: 'Mike Johnson', role: 'Developer' },
            ].map((m, i) => (
              <li
                key={i}
                className="flex justify-between items-center border border-blue-200 rounded-xl px-4 py-3 bg-white"
              >
                <span>{m.name}</span>
                <span className="text-sm text-gray-500">{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
