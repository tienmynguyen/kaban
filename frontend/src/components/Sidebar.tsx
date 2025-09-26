'use client';

import { usePathname, useRouter } from 'next/navigation'; // thêm useRouter
import Link from 'next/link';
import {
  Bell,
  Calendar,
  LayoutDashboard,
  FolderKanban,
  ClipboardList,
  Settings,
  LogOut,
  Clock,
  FileText,
} from 'lucide-react';
import { useAuth, User } from '@/contexts/auth_context';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-500', section: 'Navigation' },
  { href: '/projects', label: 'Projects', icon: FolderKanban, color: 'text-indigo-500', section: 'Navigation' },
  { href: '/tasks', label: 'Tasks', icon: ClipboardList, color: 'text-purple-500', section: 'Navigation' },
  { href: '/timeline', label: 'Timeline', icon: Clock, color: 'text-yellow-500', section: 'Navigation' },
  { href: '/reports', label: 'Reports', icon: FileText, color: 'text-orange-500', section: 'Reporting' },
  { href: '/calendar', label: 'Calendar', icon: Calendar, color: 'text-lime-500', section: 'Reporting' },
  { href: '/notifications', label: 'Notifications', icon: Bell, color: 'text-red-500', section: 'System' },
  { href: '/settings', label: 'Settings', icon: Settings, color: 'text-gray-500', section: 'System' },
];

const sections = ['Navigation', 'Reporting', 'System'];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter(); // thêm useRouter
  const { logout } = useAuth();

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    logout(); // gọi logout từ context
    router.push('/login'); // chuyển về trang login
  };

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-white border-r shadow-sm flex flex-col">
      <div className="flex-1 overflow-y-auto scrollbar-none p-3" style={{ scrollbarWidth: 'none' }}>
        {/* Header */}
        <div className="flex justify-between items-center mb-4 ">
          <h1 className="text-[24px] font-semibold text-blue-700 tracking-tight">ProjectFlow</h1>
          <div className="relative">
            <Bell className="h-4 w-4 text-red-500" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-white" />
          </div>
        </div>

        {/* Menu */}
        <nav>
          {sections.map(section => (
            <div key={section} className="mb-8">
              <p className="text-[11px] uppercase font-semibold text-gray-500 mb-2 tracking-wide">{section}</p>
              <ul className="space-y-0.5">
                {menuItems
                  .filter(item => item.section === section)
                  .map(item => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2 px-4 py-1 rounded-md transition text-[15px] font-medium ${
                          isActive(item.href)
                            ? 'bg-blue-100 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <item.icon className={`h-4 w-4 ${item.color}`} />
                        {item.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t px-3 py-3">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-md transition"
        >
          <LogOut className="h-4 w-4 text-red-400" />
          Logout
        </button>
      </div>
    </aside>
  );
}
