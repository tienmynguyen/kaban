'use client';
import React, { useState } from 'react';
import {
  FaTasks,
  FaProjectDiagram,
  FaCalendarAlt,
  FaBell,
  FaCog,
  FaBars,
  FaFilter,
  FaCheck,
  FaCommentDots,
  FaCalendarCheck,
  FaExclamationTriangle,
  FaBug,
  FaTimes,
  FaHistory,
} from 'react-icons/fa';

const NotificationCenter = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'task',
      title: 'Task assigned to you',
      description: '"Complete dashboard redesign" was assigned to you by Michael',
      time: '2 min ago',
      unread: true,
      icon: <FaTasks className="text-blue-600" />,
      bgColor: 'bg-blue-100',
    },
    {
      id: 2,
      type: 'comment',
      title: 'New comment',
      description: 'Alex commented on "User profile page": "We need to add more fields here"',
      time: '15 min ago',
      unread: true,
      icon: <FaCommentDots className="text-green-600" />,
      bgColor: 'bg-green-100',
    },
    {
      id: 3,
      type: 'meeting',
      title: 'Meeting reminder',
      description: 'Sprint planning meeting starts in 30 minutes',
      time: '1 hour ago',
      unread: true,
      icon: <FaCalendarCheck className="text-purple-600" />,
      bgColor: 'bg-purple-100',
    },
    {
      id: 4,
      type: 'deadline',
      title: 'Deadline approaching',
      description: '"API integration" is due tomorrow',
      time: '3 hours ago',
      unread: false,
      icon: <FaExclamationTriangle className="text-yellow-600" />,
      bgColor: 'bg-yellow-100',
    },
    {
      id: 5,
      type: 'bug',
      title: 'Bug reported',
      description: 'New bug reported in the checkout flow',
      time: 'Yesterday',
      unread: false,
      icon: <FaBug className="text-red-600" />,
      bgColor: 'bg-red-100',
    },
  ]);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, unread: false } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between">
          <div className="flex items-center">
            <button className="md:hidden mr-4 text-gray-600">
              <FaBars className="text-xl" />
            </button>
            <h2 className="text-lg font-semibold text-gray-800">Notification Center</h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                id="notificationBtn"
                className="p-2 rounded-full hover:bg-gray-100 relative"
                onClick={togglePopup}
              >
                <FaBell className="text-gray-600" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
                )}
              </button>
            </div>
            <div className="flex items-center">
              {/* <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="Profile"
                className="h-8 w-8 rounded-full"
              /> */}
              <span className="ml-2 text-sm font-medium text-gray-700 hidden md:inline">
                Sarah Johnson
              </span>
            </div>
          </div>
        </header>

        {/* Notification Content */}
        <main className="p-4 md:p-6">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Notification Header */}
            <div className="border-b border-gray-200 p-4 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-800">Recent Notifications</h3>
                <p className="text-sm text-gray-500">
                  You have <span className="font-medium text-blue-600">{unreadCount} unread</span>{' '}
                  notifications
                </p>
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50">
                  <FaFilter className="mr-1 inline" /> Filter
                </button>
                <button
                  className="px-3 py-1 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700"
                  onClick={markAllAsRead}
                >
                  <FaCheck className="mr-1 inline" /> Mark all as read
                </button>
              </div>
            </div>

            {/* Notification List */}
            <div className="divide-y divide-gray-200">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 hover:bg-gray-50 transition-all duration-200 notification-item ${
                    notification.unread ? 'unread border-l-4 border-blue-500' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start">
                    <div
                      className={`flex-shrink-0 h-10 w-10 rounded-full ${notification.bgColor} flex items-center justify-center`}
                    >
                      {notification.icon}
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                        <span className="text-xs text-gray-500">{notification.time}</span>
                      </div>
                      <p className="text-sm text-gray-600">{notification.description}</p>
                      <div className="mt-2 flex space-x-2">
                        {notification.type === 'task' && (
                          <>
                            <button className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                              View Task
                            </button>
                            <button className="text-xs px-2 py-1 bg-gray-50 text-gray-600 rounded hover:bg-gray-100">
                              Snooze
                            </button>
                          </>
                        )}
                        {notification.type === 'comment' && (
                          <button className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                            Reply
                          </button>
                        )}
                        {notification.type === 'meeting' && (
                          <button className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                            Join Meeting
                          </button>
                        )}
                        {notification.type === 'bug' && (
                          <button className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                            View Bug
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Notification Footer */}
            <div className="border-t border-gray-200 p-4 text-center">
              <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
                <FaHistory className="mr-1 inline" /> Load more notifications
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Notification Popup */}
      {isPopupOpen && (
        <div
          id="notificationPopup"
          className="fixed top-16 right-4 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200 animate-slide-in"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-3 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-medium text-gray-800">Notifications</h3>
            <button className="text-gray-500 hover:text-gray-700" onClick={closePopup}>
              <FaTimes />
            </button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.slice(0, 3).map((notification) => (
              <div
                key={`popup-${notification.id}`}
                className="p-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer"
                onClick={() => {
                  markAsRead(notification.id);
                  closePopup();
                }}
              >
                <div className="flex items-start">
                  <div
                    className={`flex-shrink-0 h-8 w-8 rounded-full ${notification.bgColor} flex items-center justify-center`}
                  >
                    {React.cloneElement(notification.icon, { className: 'text-sm' })}
                  </div>
                  <div className="ml-2">
                    <p className="text-sm font-medium text-gray-800">{notification.title}</p>
                    <p className="text-xs text-gray-500">
                      {notification.description.split(':')[0]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-gray-200 text-center">
            <a href="#" className="text-sm text-blue-600 font-medium hover:text-blue-800">
              View all notifications
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
