'use client'; 

import projectApiRequest from '@/apiRequest/project.api';
import { useState, useRef, useEffect } from 'react';
import { FaUserPlus, FaTimes, FaSave } from 'react-icons/fa';
import { toast } from 'sonner';

interface ProjectFormProps {
  onClose: () => void;
}

export default function AddProjectModal({ onClose }: ProjectFormProps) {
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectColorCode, setProjectColorCode] = useState('#333');
  const [timeStart, setTimeStart] = useState('');
  const [timeEnd, setTimeEnd] = useState('');
  const [projectMembers, setProjectMembers] = useState<{ email: string; role: 'OWNER' | 'MEMBER' }[]>([]);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<'OWNER' | 'MEMBER'>('MEMBER');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleAddMember = () => {
    if (!newMemberEmail.trim()) return;
    if (projectMembers.some((m) => m.email === newMemberEmail.trim())) {
      toast.error('Thành viên này đã tồn tại!');
      return;
    }
    setProjectMembers([...projectMembers, { email: newMemberEmail.trim(), role: newMemberRole }]);
    setNewMemberEmail('');
    setNewMemberRole('MEMBER');
  };

  const handleRemoveMember = (email: string) => {
    setProjectMembers(projectMembers.filter((m) => m.email !== email));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName || !projectDescription || !timeStart || !timeEnd) return;

    setIsSubmitting(true);

    try {
      const newProjectResponse = await projectApiRequest.createProject({
        name: projectName,
        description: projectDescription,
        colorCode: projectColorCode,
        start: new Date(timeStart),
        end: new Date(timeEnd),
      });

      if (!newProjectResponse.success) {
        toast.error('Tạo project thất bại!');
        setIsSubmitting(false);
        return;
      }

      const createdProject = newProjectResponse.data.project;
      toast.success('Tạo project thành công!');

      for (const member of projectMembers) {
        try {
          const res = await projectApiRequest.addMember(createdProject.id, {
            email: member.email,
            role: member.role,
          });
          if (!res.success) {
            toast.error(`Thêm thành viên ${member.email} thất bại`);
          }
        } catch (err) {
          console.error(err);
          toast.error(`Lỗi thêm thành viên ${member.email}`);
        }
      }

      onClose();
    } catch (error) {
      console.error(error);
      toast.error('Lỗi khi tạo project');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    modalRef.current?.focus();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/40 p-4">
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] bg-white p-6 rounded-3xl shadow-xl border border-blue-200 overflow-y-auto"
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
        >
          <FaTimes className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">🎯 Add New Project</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g., Club Management System"
                required
                className="w-full px-4 py-2 border border-blue-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1">Start Time</label>
              <input
                type="datetime-local"
                value={timeStart}
                onChange={(e) => setTimeStart(e.target.value)}
                required
                className="w-full px-4 py-2 border border-blue-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1">End Time</label>
              <input
                type="datetime-local"
                value={timeEnd}
                onChange={(e) => setTimeEnd(e.target.value)}
                required
                className="w-full px-4 py-2 border border-blue-300 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1">Color Code</label>
              <input
                type="color"
                value={projectColorCode}
                onChange={(e) => setProjectColorCode(e.target.value)}
                className="w-20 h-10 p-0 border border-blue-300 rounded-xl"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-blue-900 mb-1">Description</label>
              <textarea
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                rows={6}
                placeholder="Describe your project..."
                required
                className="w-full px-4 py-2 border border-blue-300 rounded-xl"
              />
            </div>
          </div>

          {/* Add Members - full width */}
          <div className="md:col-span-2 space-y-4">
            <label className="block text-sm font-semibold text-blue-900 mb-2">Add Members</label>
            <div className="flex gap-2 flex-wrap">
              <input
                type="email"
                placeholder="Enter member email"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                className="flex-1 px-4 py-2 border border-blue-300 rounded-xl min-w-[200px]"
              />
              <select
                value={newMemberRole}
                onChange={(e) => setNewMemberRole(e.target.value as 'OWNER' | 'MEMBER')}
                className="px-4 py-2 border border-blue-300 rounded-xl"
              >
                <option value="MEMBER">MEMBER</option>
                <option value="OWNER">OWNER</option>
              </select>
              <button
                type="button"
                onClick={handleAddMember}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center gap-2"
              >
                <FaUserPlus /> Add
              </button>
            </div>

            {projectMembers.length > 0 && (
              <ul className="mt-2 space-y-1 max-h-48 overflow-y-auto">
                {projectMembers.map((member, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between px-4 py-2 bg-blue-100 rounded-xl"
                  >
                    <span className="text-sm">{member.email} ({member.role})</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member.email)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <FaTimes />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-2 flex justify-end gap-4 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center gap-2"
            >
              <FaSave />
              {isSubmitting ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
