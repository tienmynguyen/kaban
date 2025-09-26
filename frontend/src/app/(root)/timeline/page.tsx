'use client';
import { useState, useEffect } from 'react';
import {
  FaPlus,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaListUl,
  FaDownload,
  FaPalette,
  FaCode,
  FaCheckCircle,
  FaTasks,
  FaUserTie,
} from 'react-icons/fa';
import Sidebar from '@/components/Sidebar';

const ProjectTimelineDashboard = () => {
  const [currentDate] = useState(new Date());
  const [dateHeaders, setDateHeaders] = useState<JSX.Element[]>([]);
  const [activeView, setActiveView] = useState<'timeline' | 'list' | 'calendar'>('timeline');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    design: true,
    development: true,
    testing: true,
  });

  useEffect(() => {
    generateDateHeaders();
  }, []);

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) => ({
      ...prev,
      [group]: !prev[group],
    }));
  };

  const generateDateHeaders = () => {
    const startDate = new Date('2023-06-01');
    const endDate = new Date('2023-06-30');
    const headers: JSX.Element[] = [];
    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      const day = currentDate.getDate();
      const dayName = currentDate.toLocaleDateString('en-US', { weekday: 'short' });
      const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
      const isToday = currentDate.toDateString() === new Date().toDateString();

      headers.push(
        <div
          key={currentDate.toString()}
          className={`p-2 text-center border-r border-gray-200 min-w-[60px] ${
            isWeekend ? 'bg-gray-50' : ''
          } ${isToday ? 'bg-blue-50 border-l-2 border-r-2 border-l-blue-500 border-r-blue-500' : ''}`}
        >
          <div className={`text-xs ${isWeekend ? 'text-gray-500' : 'text-gray-600'}`}>
            {dayName}
          </div>
          <div
            className={`text-sm font-medium ${
              isWeekend ? 'text-gray-500' : 'text-gray-800'
            } ${isToday ? 'text-blue-600' : ''}`}
          >
            {day}
          </div>
        </div>
      );

      currentDate.setDate(currentDate.getDate() + 1);
    }

    setDateHeaders(headers);
  };

  return (
    <div className=" bg-gray-50 font-sans min-h-screen">
      <Sidebar />
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Project Timeline</h1>
              <p className="text-gray-600 mt-1">Track progress and manage deadlines</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="bg-white border border-gray-300 hover:bg-gray-50 px-3 py-2 rounded-lg flex items-center text-gray-700 transition-colors">
                <FaDownload className="mr-2" size={14} />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      {/* Timeline Controls */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select className="block appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm">
                <option>All Projects</option>
                <option>Website Redesign</option>
                <option>Mobile App</option>
                <option>Marketing Campaign</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <FaChevronDown size={12} />
              </div>
            </div>
            <div className="relative">
              <select className="block appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm">
                <option>All Teams</option>
                <option>Design</option>
                <option>Development</option>
                <option>Marketing</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <FaChevronDown size={12} />
              </div>
            </div>
            <div className="relative">
              <select className="block appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-3 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm">
                <option>All Status</option>
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <FaChevronDown size={12} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`px-3 py-1 rounded-md text-sm ${activeView === 'timeline' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                onClick={() => setActiveView('timeline')}
              >
                Timeline
              </button>
              <button
                className={`px-3 py-1 rounded-md text-sm ${activeView === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                onClick={() => setActiveView('list')}
              >
                List
              </button>
              <button
                className={`px-3 py-1 rounded-md text-sm ${activeView === 'calendar' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600'}`}
                onClick={() => setActiveView('calendar')}
              >
                Calendar
              </button>
            </div>

            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button className="bg-white hover:bg-gray-50 px-3 py-2 text-gray-600 border-r">
                <FaChevronLeft size={12} />
              </button>
              <button className="bg-white hover:bg-gray-50 px-4 py-2 text-sm text-gray-600 font-medium">
                Jun 2023
              </button>
              <button className="bg-white hover:bg-gray-50 px-3 py-2 text-gray-600 border-l">
                <FaChevronRight size={12} />
              </button>
            </div>

            <button className="bg-white border border-gray-300 hover:bg-gray-50 px-3 py-2 rounded-lg text-gray-600">
              <FaCalendarAlt size={14} />
            </button>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <main className="container mx-auto px-6 py-6">
        {/* Project Summary Card */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-gray-800">Website Redesign Project</h2>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  On Track
                </span>
              </div>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Redesign company website with modern UI/UX, improved performance, and new content
                structure.
              </p>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaUserTie size={14} />
                  <span>Project Lead: Sarah Johnson</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FaTasks size={14} />
                  <span>12 Tasks</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="text-center">
                <p className="text-sm text-gray-500">Start Date</p>
                <p className="font-medium text-gray-800">May 15, 2023</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500">End Date</p>
                <p className="font-medium text-gray-800">Aug 30, 2023</p>
              </div>
              <div className="text-center min-w-[100px]">
                <p className="text-sm text-gray-500">Progress</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }} />
                </div>
                <p className="text-sm mt-1 font-medium text-gray-800">45% Complete</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline View */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {/* Timeline Header */}
          <div className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] bg-gray-50 border-b">
            <div className="p-3 text-left font-medium text-gray-500 border-r flex items-center">
              <span>Tasks & Milestones</span>
            </div>
            {dateHeaders}
          </div>

          {/* Timeline Content */}
          <div className="divide-y divide-gray-200">
            {/* Design Phase Group */}
            <div className="group">
              <div
                className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] bg-gray-50 hover:bg-gray-100 cursor-pointer border-b"
                onClick={() => toggleGroup('design')}
              >
                <div className="p-3 border-r flex items-center">
                  <FaPalette className="text-purple-500 mr-3" />
                  <h3 className="font-medium text-gray-800">Design Phase</h3>
                  <span className="ml-auto text-sm text-gray-500">3 tasks</span>
                  <FaChevronDown
                    className={`ml-2 text-gray-400 transition-transform ${expandedGroups.design ? 'rotate-0' : '-rotate-90'}`}
                    size={12}
                  />
                </div>
                <div className="relative col-span-30">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-purple-100" />
                </div>
              </div>

              {expandedGroups.design && (
                <>
                  {/* Milestone */}
                  <div className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] hover:bg-gray-50">
                    <div className="p-3 border-r flex items-center pl-8">
                      <div className="w-3 h-3 rounded-full bg-purple-500 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-medium text-gray-800">Project Kickoff</h4>
                        <p className="text-xs text-gray-500">Milestone</p>
                      </div>
                    </div>
                    <div className="relative col-span-30">
                      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-purple-100" />
                      <div
                        className="absolute top-1/2 -mt-1.5 w-3 h-3 rounded-full bg-purple-500 border-2 border-white shadow-sm"
                        style={{ left: '0%' }}
                      />
                    </div>
                  </div>

                  {/* Task */}
                  <div className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] hover:bg-gray-50">
                    <div className="p-3 border-r pl-12">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-blue-500 mr-3 flex-shrink-0" />
                        <h4 className="font-medium text-gray-800">Wireframe Creation</h4>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Assigned to Sarah</p>
                    </div>
                    <div className="relative py-3" style={{ gridColumn: 'span 10' }}>
                      <div
                        className="absolute top-1/2 -mt-2 left-0 right-0 h-4 bg-blue-100 rounded"
                        style={{ left: '10%', width: '90%' }}
                      />
                      <div
                        className="absolute top-1/2 -mt-2 left-0 h-4 bg-blue-500 rounded-l"
                        style={{ left: '10%', width: '90%' }}
                      />
                      <div className="absolute inset-0 flex items-center px-2 text-xs font-medium text-gray-700">
                        Jun 1 - Jun 10
                      </div>
                    </div>
                  </div>

                  {/* Another Task */}
                  <div className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] hover:bg-gray-50">
                    <div className="p-3 border-r pl-12">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-blue-500 mr-3 flex-shrink-0" />
                        <h4 className="font-medium text-gray-800">UI Design</h4>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Assigned to Mike</p>
                    </div>
                    <div className="relative py-3" style={{ gridColumn: 'span 14' }}>
                      <div
                        className="absolute top-1/2 -mt-2 left-0 right-0 h-4 bg-blue-100 rounded"
                        style={{ width: '100%' }}
                      />
                      <div
                        className="absolute top-1/2 -mt-2 left-0 h-4 bg-blue-500 rounded"
                        style={{ width: '100%' }}
                      />
                      <div className="absolute inset-0 flex items-center px-2 text-xs font-medium text-gray-700">
                        Jun 10 - Jun 23
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Development Phase Group */}
            <div className="group">
              <div
                className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] bg-gray-50 hover:bg-gray-100 cursor-pointer border-b"
                onClick={() => toggleGroup('development')}
              >
                <div className="p-3 border-r flex items-center">
                  <FaCode className="text-green-500 mr-3" />
                  <h3 className="font-medium text-gray-800">Development Phase</h3>
                  <span className="ml-auto text-sm text-gray-500">3 tasks</span>
                  <FaChevronDown
                    className={`ml-2 text-gray-400 transition-transform ${expandedGroups.development ? 'rotate-0' : '-rotate-90'}`}
                    size={12}
                  />
                </div>
                <div className="relative col-span-30">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-100" />
                </div>
              </div>

              {expandedGroups.development && (
                <>
                  {/* Task */}
                  <div className="grid grid-cols-[300px,repeat(30,minmax(60px,1fr))] hover:bg-gray-50">
                    <div className="p-3 border-r pl-12">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-green-500 mr-3 flex-shrink-0" />
                        <h4 className="font-medium text-gray-800">Frontend Development</h4>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Assigned to Dev Team</p>
                    </div>
                    <div className="relative py-3" style={{ gridColumn: 'span 20' }}>
                      <div
                        className="absolute top-1/2 -mt-2 left-0 right-0 h-4 bg-green-100 rounded"
                        style={{ left: '10%', width: '80%' }}
                      />
                      <div
                        className="absolute top-1/2 -mt-2 left-0 h-4 bg-green-500 rounded"
                        style={{ left: '10%', width: '80%' }}
                      />
                      <div className="absolute inset-0 flex items-center px-2 text-xs font-medium text-gray-700">
                        Jul 1 - Jul 20
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Legend and Help */}
        <div className="mt-6 flex flex-col md:flex-row gap-4">
          <div className="bg-white rounded-lg shadow-sm border p-4 flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-3">Timeline Legend</h3>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-sm text-gray-600">Milestone</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded border-2 border-blue-500"></div>
                <span className="text-sm text-gray-600">Design Task</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded border-2 border-green-500"></div>
                <span className="text-sm text-gray-600">Development Task</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded border-2 border-yellow-400"></div>
                <span className="text-sm text-gray-600">Testing Task</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded border-2 border-gray-300"></div>
                <span className="text-sm text-gray-600">Planned</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-4 flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-3">Quick Actions</h3>
            <div className="flex flex-wrap gap-2">
              <button className="text-sm bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1 rounded-lg flex items-center gap-1">
                <FaPlus size={12} />
                <span>Add Task</span>
              </button>
              <button className="text-sm bg-gray-50 hover:bg-gray-100 text-gray-600 px-3 py-1 rounded-lg flex items-center gap-1">
                <FaCheckCircle size={12} />
                <span>Mark Complete</span>
              </button>
              <button className="text-sm bg-gray-50 hover:bg-gray-100 text-gray-600 px-3 py-1 rounded-lg flex items-center gap-1">
                <FaDownload size={12} />
                <span>Export PDF</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectTimelineDashboard;
