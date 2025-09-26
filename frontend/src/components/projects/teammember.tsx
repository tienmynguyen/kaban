import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import AddMemberModal from '@/components/projects/addmember';

interface TeamMember {
  initials: string;
  name: string;
  email: string;
  role: string;
  tasks: string;
  progress: number;
}

interface TeamMembersProps {
  members: TeamMember[];
}

const TeamMembers: React.FC<TeamMembersProps> = ({ members }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [memberList, setMemberList] = useState<TeamMember[]>(members);

  const getRoleColor = (role: string) => {
    const roleColors: Record<string, string> = {
      'Project Manager': 'bg-purple-100 text-purple-800',
      'Frontend Lead': 'bg-blue-100 text-blue-800',
      'Backend Lead': 'bg-indigo-100 text-indigo-800',
      'UI/UX Designer': 'bg-pink-100 text-pink-800',
      Developer: 'bg-green-100 text-green-800',
      'QA Engineer': 'bg-yellow-100 text-yellow-800',
      Default: 'bg-gray-100 text-gray-800',
    };
    return roleColors[role] || roleColors['Default'];
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  // const handleSaveMember = (member: Omit<TeamMember, 'initials' | 'progress'>) => {
  //   const newMember: TeamMember = {
  //     ...member,
  //     initials: getInitials(member.name),
  //     progress: 0,
  //   };
  //   setMemberList([...memberList, newMember]);
  //   setShowAddForm(false);
  // };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Team Members</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <PlusIcon className="h-4 w-4" />
          New Member
        </button>
      </div>

      <AddMemberModal
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        // onSave={handleSaveMember}
      />

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                NAME
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ROLE
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                TASKS
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                PROGRESS
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {memberList.map((member, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div
                      className={`flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full font-bold ${getRoleColor(member.role)}`}
                    >
                      {member.initials}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{member.name}</div>
                      <div className="text-sm text-gray-500">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(member.role)}`}
                  >
                    {member.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {member.tasks}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${
                        member.progress >= 80
                          ? 'bg-green-600'
                          : member.progress >= 50
                            ? 'bg-yellow-500'
                            : 'bg-red-500'
                      }`}
                      style={{ width: `${member.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{member.progress}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamMembers;
