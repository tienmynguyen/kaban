'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProjectDetails from '@/components/projects/projectdetail';
import TeamMembers from '@/components/projects/teammember';
import Tasks from '@/components/projects/task';
import ProgressOverview from '@/components/projects/progressoverview';
import ProjectTimeline from '@/components/projects/projecttimeline';
import { toast } from 'sonner';
import projectApiRequest from '@/apiRequest/project.api';
import taskApiRequest from '@/apiRequest/task.api';
import dayjs from 'dayjs';

interface UserProject {
  id: number;
  role: 'OWNER' | 'MEMBER';
  user: {
    id: number;
    email: string;
    name: string;
    image: string | null;
  };
}

interface Task {
  id: number;
  name: string;
  description: string;
  start: Date;
  end: Date;
  status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED';
  userTasks?: { user: { name: string } }[];
}

interface Project {
  id: number;
  name: string;
  description: string;
  colorCode: string;
  status: string;
  start: Date;
  end: Date;
  tasks: Task[];
  userProjects: UserProject[];
}

const ProjectPage: React.FC = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);

  const fetchProject = async () => {
    if (!id) return;

    try {
      const res = await projectApiRequest.getProjectById(Number(id));
      if (res.success && res.data.project) {
        const proj = res.data.project;
        setProject({
          ...proj,
          start: new Date(proj.start),
          end: new Date(proj.end),
          tasks: proj.tasks.map((t: Task) => ({
            ...t,
            start: new Date(t.start),
            end: new Date(t.end),
          })),
        });
      } else {
        toast.error('Không lấy được dữ liệu project');
      }
    } catch (err) {
      console.error(err);
      toast.error('Lỗi khi lấy chi tiết project');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [id]);

  const handleCreateTask = async (taskData: { name: string; description: string; end: Date }) => {
    if (!project) return;
    try {
      const res = await taskApiRequest.createTask(project.id, {
        name: taskData.name,
        description: taskData.description,
        end: taskData.end,
      });

      if (res.success) {
        toast.success('Tạo task thành công');
        await fetchProject();
      } else {
        toast.error(res.message || 'Tạo task thất bại');
      }
    } catch (err) {
      console.error(err);
      toast.error('Có lỗi khi tạo task');
    }
  };

  if (loading) return <div className="p-8">Đang tải dữ liệu...</div>;
  if (!project) return <div className="p-8">Project không tồn tại</div>;

  // Map dữ liệu tasks cho UI
 const tasksForUI = project.tasks.map((t) => ({
  id: t.id.toString(),
  name: t.name || t.title || 'Untitled Task', // fallback nếu t.name null
  description: t.description || '',
  assignedTo: t.userTasks?.[0]?.user?.name || 'N/A',
  start: t.start,
  end: t.end,
  status: t.status.toLowerCase() as 'todo' | 'in-progress' | 'completed',
}));


  const teamMembers = project.userProjects.map((up) => ({
    initials: up.user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase(),
    name: up.user.name,
    email: up.user.email,
    role: up.role,
    tasks: `${tasksForUI.filter((task) => task.assignedTo === up.user.name).length}/${tasksForUI.length}`,
    progress: 0,
    image: up.user.image,
  }));

  const progressItems = [
    {
      name: 'Project Overall',
      progress: Math.round(
        (tasksForUI.filter((t) => t.status === 'completed').length / tasksForUI.length) * 100
      ),
    },
  ];

  const timelineEvents = [
    { title: 'Start', date: project.start.toLocaleDateString(), description: 'Project bắt đầu' },
    { title: 'End', date: project.end.toLocaleDateString(), description: 'Project kết thúc dự kiến' },
  ];

  const handleDelete = () => {
    if (confirm('Bạn có chắc chắn muốn xóa dự án này?')) {
      setProject(null);
    }
  };

  const handleUpdate = () => setShowEdit(true);

  const handleSaveUpdate = async () => {
    if (!project) return;

    try {
      const payload = {
        name: project.name,
        description: project.description,
        colorCode: project.colorCode || '#333333',
        start: project.start,
        end: project.end,
      };

      const res = await projectApiRequest.updateProject(project.id, payload);

      if (res.success) {
        toast.success('Cập nhật project thành công');
        await fetchProject();
        setShowEdit(false);
      } else {
        toast.error('Cập nhật thất bại');
      }
    } catch (err) {
      console.error(err);
      toast.error('Có lỗi xảy ra khi cập nhật project');
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="bg-sky-50 shadow-lg px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-gray-800">{project.name}</h1>
        <div className="flex space-x-3">
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Cập nhật
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Xóa
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Project Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <ProjectDetails
              projectName={project.name}
              creator={teamMembers.find((m) => m.role === 'OWNER')?.name || ''}
              creationDate={project.start.toLocaleDateString()}
              description={project.description}
              startDate={project.start.toLocaleDateString()}
              endDate={project.end.toLocaleDateString()}
              duration={`${Math.ceil(
                (project.end.getTime() - project.start.getTime()) / (1000 * 60 * 60 * 24)
              )} days`}
              progress={progressItems[0].progress}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Tasks</h2>
                <Tasks
                  projectId={project.id}
                  tasks={tasksForUI}
                  onTasksChange={(updatedTasks) => {
  setProject({
    ...project,
    tasks: updatedTasks.map((t) => ({
      id: Number(t.id),
      name: t.name,                // dùng đúng field name
      description: t.description,  // dùng description
      start: t.start,
      end: t.end,
      status: t.status.toUpperCase() as 'TODO' | 'IN_PROGRESS' | 'COMPLETED',
      userTasks: t.assignedTo ? [{ user: { name: t.assignedTo } }] : [],
      projectId: project.id,
    })),
  });
}}

                />
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Team Members</h2>
                <TeamMembers members={teamMembers} />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <ProgressOverview title="Project Progress" items={progressItems} />
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Timeline</h2>
                <ProjectTimeline events={timelineEvents} />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      {showEdit && project && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg w-96 space-y-4 overflow-y-auto max-h-[90vh]">
            <h2 className="text-lg font-semibold mb-2">Cập nhật dự án</h2>
            <div className="space-y-2">
              <label className="text-sm font-medium">Tên dự án</label>
              <input
                className="border w-full p-2 rounded-lg"
                value={project.name}
                onChange={(e) => setProject({ ...project, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Mô tả</label>
              <textarea
                className="border w-full p-2 rounded-lg"
                value={project.description}
                onChange={(e) => setProject({ ...project, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Màu sắc</label>
              <input
                type="color"
                className="border w-16 h-10 p-0 rounded-lg"
                value={project.colorCode}
                onChange={(e) => setProject({ ...project, colorCode: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Ngày bắt đầu</label>
              <input
                type="datetime-local"
                className="border w-full p-2 rounded-lg"
                value={dayjs(project.start).format('YYYY-MM-DDTHH:mm')}
                onChange={(e) => setProject({ ...project, start: new Date(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Ngày kết thúc</label>
              <input
                type="datetime-local"
                className="border w-full p-2 rounded-lg"
                value={dayjs(project.end).format('YYYY-MM-DDTHH:mm')}
                onChange={(e) => setProject({ ...project, end: new Date(e.target.value) })}
              />
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setShowEdit(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg"
              >
                Hủy
              </button>
              <button
                onClick={handleSaveUpdate}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectPage;
