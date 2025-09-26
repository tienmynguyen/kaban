'use client';

import { useState } from 'react';
import {
  FaSearch,
  FaPlus,
  FaChevronLeft,
  FaChevronRight,
  FaFilter,
  FaSort,
  FaEllipsisV,
  FaCalendarAlt,
  FaUser,
} from 'react-icons/fa';
import { FiCheck } from 'react-icons/fi';
import { Task, Comment } from '@/types/calendar';
import Sidebar from '@/components/sidebar';
const KanbanCalendar = () => {
  const [selectedDay, setSelectedDay] = useState<number | null>(27);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Redesign landing page',
      description: 'Create new layout for the homepage with updated branding',
      priority: 'high',
      dueDate: 'Jun 27',
      status: 'todo',
      completedSubtasks: 2,
      totalSubtasks: 4,
      tags: ['Design', 'Frontend'],
    },
    {
      id: '2',
      title: 'User research interviews',
      description: 'Conduct 5 user interviews for the new feature',
      priority: 'medium',
      dueDate: 'Jun 28',
      status: 'todo',
    },
    {
      id: '3',
      title: 'Update documentation',
      description: 'Add new API endpoints to developer docs',
      priority: 'none',
      dueDate: 'Jun 30',
      status: 'todo',
    },
    {
      id: '4',
      title: 'Fix checkout bug',
      description: 'Payment processing fails for international customers',
      priority: 'high',
      dueDate: 'Jun 26',
      status: 'in-progress',
    },
  ]);

  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'John Doe',
      initials: 'JD',
      content: "I've attached some inspiration for the new design in the files section.",
      time: '2 hours ago',
      color: 'blue',
    },
    {
      id: '2',
      author: 'Alice Smith',
      initials: 'AS',
      content: "Thanks John! Let's make sure to include the new pricing table in the redesign.",
      time: '1 hour ago',
      color: 'green',
    },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    status: 'todo' | 'in-progress' | 'done'
  ) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');

    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, status } : task)));
  };

  const addComment = () => {
    if (newComment.trim() === '') return;

    const newCommentObj: Comment = {
      id: Date.now().toString(),
      author: 'You',
      initials: '+',
      content: newComment,
      time: 'Just now',
      color: 'gray',
    };

    setComments([...comments, newCommentObj]);
    setNewComment('');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'red';
      case 'medium':
        return 'yellow';
      case 'low':
        return 'green';
      default:
        return 'gray';
    }
  };

  const getStatusCount = (status: string) => {
    return tasks.filter((task) => task.status === status).length;
  };

  return (
    <div className=" top-0 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Sidebar />
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">TaskFlow</h1>
            <p className="text-gray-600">Your productivity companion</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tasks..."
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center">
              <FaPlus className="mr-2" /> New Task
            </button>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold cursor-pointer">
              JD
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Calendar Section */}
          <div className="lg:w-1/3 bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Calendar</h2>
              <div className="flex space-x-2">
                <button className="p-2 rounded-lg hover:bg-gray-100">
                  <FaChevronLeft />
                </button>
                <button className="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 font-medium">
                  June 2023
                </button>
                <button className="p-2 rounded-lg hover:bg-gray-100">
                  <FaChevronRight />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {[28, 29, 30, 31, 1, 2, 3].map((day) => (
                <div
                  key={`week1-${day}`}
                  className="calendar-day text-center py-3 rounded-lg text-gray-400"
                >
                  {day}
                </div>
              ))}

              {[4, 5, 6, 7, 8, 9, 10].map((day) => (
                <div key={`week2-${day}`} className="calendar-day text-center py-3 rounded-lg">
                  {day}
                </div>
              ))}

              {[11, 12, 13, 14, 15, 16, 17].map((day) => (
                <div key={`week3-${day}`} className="calendar-day text-center py-3 rounded-lg">
                  {day}
                </div>
              ))}

              {[18, 19, 20, 21, 22, 23, 24].map((day) => (
                <div key={`week4-${day}`} className="calendar-day text-center py-3 rounded-lg">
                  {day}
                </div>
              ))}

              <div className="calendar-day today text-center py-3 rounded-lg font-semibold">25</div>
              <div className="calendar-day text-center py-3 rounded-lg">26</div>
              <div
                className={`calendar-day text-center py-3 rounded-lg font-semibold ${selectedDay === 27 ? 'selected' : ''}`}
                onClick={() => handleDayClick(27)}
              >
                27
              </div>
              <div className="calendar-day text-center py-3 rounded-lg">28</div>
              <div className="calendar-day text-center py-3 rounded-lg">29</div>
              <div className="calendar-day text-center py-3 rounded-lg">30</div>
              <div className="calendar-day text-center py-3 rounded-lg text-gray-400">1</div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Today&aposs Schedule</h3>
              <div className="space-y-4">
                <div className="flex items-start p-3 bg-blue-50 rounded-lg">
                  <div className="w-2 h-full bg-blue-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium text-gray-800">Team Standup Meeting</p>
                    <p className="text-sm text-gray-600">10:00 AM - 10:30 AM</p>
                  </div>
                </div>
                <div className="flex items-start p-3 bg-purple-50 rounded-lg">
                  <div className="w-2 h-full bg-purple-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium text-gray-800">Client Presentation</p>
                    <p className="text-sm text-gray-600">2:00 PM - 3:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-full bg-green-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium text-gray-800">Code Review</p>
                    <p className="text-sm text-gray-600">4:00 PM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kanban Board Section */}
          <div className="lg:w-2/3">
            {/* Task Details Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Task Details</h3>
              <div className="space-y-6">
                {tasks
                  .filter((task) => task.id === '1')
                  .map((task) => (
                    <div key={task.id}>
                      <h4 className="font-medium text-gray-800 mb-2">{task.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <span
                            className={`task-dot bg-${getPriorityColor(task.priority)}-500`}
                          ></span>
                          <span>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}{' '}
                            Priority
                          </span>
                        </div>
                        <div className="flex items-center">
                          <FaCalendarAlt className="mr-1" />
                          <span>Due {task.dueDate}</span>
                        </div>
                        <div className="flex items-center">
                          <FaUser className="mr-1" />
                          <span>Assigned to you</span>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4">{task.description}</p>
                      <div className="flex items-center space-x-2 mb-4">
                        {task.tags?.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-1 ${
                              tag === 'Design'
                                ? 'bg-blue-100 text-blue-800'
                                : tag === 'Frontend'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-gray-100 text-gray-800'
                            } text-xs rounded-full`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}

                <div>
                  <h5 className="font-medium text-gray-800 mb-3">Subtasks (2/4 completed)</h5>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked
                        className="mr-3 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 line-through">
                        Gather requirements from marketing
                      </span>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked
                        className="mr-3 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700 line-through">Create wireframes</span>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-3 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">Design mockups</span>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        className="mr-3 h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-gray-700">Get stakeholder approval</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-800 mb-3">Comments</h5>
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="flex">
                        <div
                          className={`w-10 h-10 rounded-full ${
                            comment.color === 'blue'
                              ? 'bg-blue-100 text-blue-600'
                              : comment.color === 'green'
                                ? 'bg-green-100 text-green-600'
                                : 'bg-gray-100 text-gray-600'
                          } flex items-center justify-center font-semibold mr-3`}
                        >
                          {comment.initials}
                        </div>
                        <div className="flex-1">
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-medium text-sm">{comment.author}</span>
                              <span className="text-xs text-gray-500">{comment.time}</span>
                            </div>
                            <p className="text-sm text-gray-700">{comment.content}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center mt-4">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-semibold mr-3">
                        +
                      </div>
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addComment()}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KanbanCalendar;
