'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaPlus, FaUserPlus, FaSearch, FaUserCircle, FaClock } from 'react-icons/fa';
import Image from 'next/image';
import AddProjectModal from '@/components/projects/addproject';
import { toast } from 'sonner';
import projectApiRequest from '@/apiRequest/project.api';

const Dashboard = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [showAddProject, setShowAddProject] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await projectApiRequest.getAllProject();
        if (response.success) {
          // API trả về data.projects
          setProjects(response.data.projects);
        } else {
          toast.error('Không thể lấy danh sách project');
          console.log('API Response:', response);

        }
      } catch (error) {
        toast.error('Lỗi khi lấy danh sách project');
        console.error(error);
      }
    };

    fetchProjects();
  }, [showAddProject]);

  const getProgressColor = (progress: number) => {
    if (progress >= 70) return 'bg-green-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FaUserCircle className="text-blue-600" />
            My Project
          </h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
            <Image
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Profile"
              width={32}
              height={32}
              className="rounded-full"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setShowAddProject(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
          >
            <FaPlus /> <span>Add Project</span>
          </button>
        </div>

        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-100 text-xs text-gray-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Members</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Progress</th>
                <th className="px-4 py-3">Start</th>
                <th className="px-4 py-3">End</th>
              </tr>
            </thead>
            <tbody className="text-xs text-gray-700">
              {projects.map((project, index) => {
                const owner = project.userProjects?.find((u: any) => u.role === 'OWNER')?.user;
                const memberCount = project.userProjects?.length || 0;
                const progress = project.status === 'IN_PROGRESS' ? 50 : project.status === 'PENDING' ? 20 : 100;

                return (
                  <tr
                    key={project.id}
                    className={`${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-100 transition-colors`}
                  >
                    <td className="px-4 py-3">
                      <Link href={`/projects/${project.id}`} className="text-blue-600 hover:underline">
                        {project.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{project.description}</td>
                    <td className="px-4 py-3 flex items-center gap-1">
                      <FaUserPlus className="text-green-500" /> {memberCount}
                    </td>
                    <td className="px-4 py-3 flex items-center gap-1">
                      <FaUserCircle /> {owner?.name || 'N/A'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`${getProgressColor(progress)} h-2 rounded-full`} style={{ width: `${progress}%` }}></div>
                      </div>
                      <span className="text-[10px] text-gray-500 ml-1">{progress}%</span>
                    </td>
                    <td className="px-4 py-3">
                      <FaClock className="inline text-gray-400 mr-1" /> {new Date(project.start).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <FaClock className="inline text-gray-400 mr-1" /> {new Date(project.end).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <FaClock className="inline text-gray-400 mr-1" /> {new Date(project.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>

      {showAddProject && (
        <AddProjectModal onClose={() => setShowAddProject(false)} />
      )}
    </>
  );
};

export default Dashboard;
