'use client';

import { useState } from 'react';
import {
  Settings,
  Palette,
  Bell,
  Users,
  Database,
  Trash2,
  Shield,
  Globe,
  UserCog,
} from 'lucide-react';

import GeneralSettings from '@/components/settings/GeneralSettings';
import ThemeSettings from '@/components/settings/ThemeSettings';
import NotificationSettings from '@/components/settings/NotificationSettings';
import UserPermissions from '@/components/settings/UserPermissions';
import BackupSettings from '@/components/settings/BackupSettings';
import DangerZone from '@/components/settings/DangerZone';
import SecurityPrivacySettings from '@/components/settings/SecurityPrivacySettings';
import LanguageRegionSettings from '@/components/settings/LanguageRegionSettings';
import AccountSettings from '@/components/settings/AccountSettings';
import Sidebar from '@/components/Sidebar';
const tabs = [
  { key: 'general', label: 'General', icon: Settings },
  { key: 'theme', label: 'Theme', icon: Palette },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'permissions', label: 'Permissions', icon: Users },
  { key: 'backup', label: 'Backup & Data', icon: Database },
  { key: 'security', label: 'Security & Privacy', icon: Shield },
  { key: 'language', label: 'Language & Region', icon: Globe },
  { key: 'account', label: 'Account Settings', icon: UserCog },
  { key: 'danger', label: 'Danger Zone', icon: Trash2 },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettings />;
      case 'theme':
        return <ThemeSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'permissions':
        return <UserPermissions />;
      case 'backup':
        return <BackupSettings />;
      case 'security':
        return <SecurityPrivacySettings />;
      case 'language':
        return <LanguageRegionSettings />;
      case 'account':
        return <AccountSettings />;
      case 'danger':
        return <DangerZone />;
      default:
        return null;
    }
  };

  return (
    <div className=" top-0 flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />
      <aside className="w-64 bg-white border-r shadow-lg p-6 flex flex-col rounded-r-2xl">
        <h2 className="text-xl font-bold text-gray-800 mb-6">⚙️ System Settings</h2>
        <nav className="flex flex-col gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300 group
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 font-semibold shadow-sm border-l-4 border-blue-500'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                  }`}
              >
                <Icon
                  size={18}
                  className={`transition-transform duration-300 ${isActive ? 'text-blue-600 scale-110' : 'group-hover:scale-110'}`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 transition-all duration-300">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <h1 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            {tabs.find((tab) => tab.key === activeTab)?.label}
          </h1>
          <div className="space-y-6 animate-fadeIn">{renderTabContent()}</div>
        </div>
      </main>
    </div>
  );
}
