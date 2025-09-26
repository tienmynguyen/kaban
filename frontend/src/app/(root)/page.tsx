"use client"

import { useAuth } from "@/contexts/auth_context"
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  BarChart3,
  Eye
} from 'lucide-react'

const stats = [
  {
    title: "Total Tasks",
    value: "4",
    subtitle: "1 completed",
    icon: CheckCircle,
    color: "text-blue-600"
  },
  {
    title: "Completion Rate",
    value: "25%",
    subtitle: "",
    icon: BarChart3,
    color: "text-green-600",
    progress: 25
  },
  {
    title: "In Progress",
    value: "0",
    subtitle: "Active tasks",
    icon: Clock,
    color: "text-yellow-600"
  },
  {
    title: "Overdue",
    value: "3",
    subtitle: "Need attention",
    icon: AlertTriangle,
    color: "text-red-600"
  }
]

const recentTasks = [
  {
    id: 1,
    title: "Design Homepage Layout",
    project: "Website Redesign",
    updated: "10 minutes ago",
    due: "7 months ago",
    status: "review",
    color: "bg-orange-500"
  },
  {
    id: 2,
    title: "Implement Authentication",
    project: "Mobile App",
    updated: "7 months ago",
    due: "7 months ago",
    status: "review",
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "Write Documentation",
    project: "Website Redesign",
    updated: "7 months ago",
    due: "7 months ago",
    status: "done",
    color: "bg-blue-500"
  },
  {
    id: 4,
    title: "Setup Database Schema",
    project: "Mobile App",
    updated: "7 months ago",
    due: "7 months ago",
    status: "todo",
    color: "bg-gray-400"
  }
]
const projects = [
  {
    name: "Website Redesign",
    icon: "W",
    color: "bg-blue-500",
    members: 3,
    tasks: 2,
    progress: 50
  },
  {
    name: "Mobile App",
    icon: "M",
    color: "bg-purple-500",
    members: 2,
    tasks: 2,
    progress: 0
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'done':
      return 'bg-green-100 text-green-800'
    case 'review':
      return 'bg-purple-100 text-purple-800'
    case 'todo':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function Dashboard() {

  const { user } = useAuth()
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">TaskFlow</h1>
          <p className="text-gray-600 mt-1">
            Welcome back, {user ?.name || user?.email}! Here's what's happening with your projects today.
          </p>
        </div>
      </div>
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  {stat.subtitle && (
                    <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
                  )}
                </div>
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              {stat.progress !== undefined && (
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${stat.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="flex justify-end">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Eye className="w-4 h-4" />
          <span>View My Tasks</span>
        </button>
      </div>
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Recent Tasks</h2>
            <p className="text-gray-600 mb-6">Latest updates across all projects</p>
            
            <div className="space-y-4">
              {recentTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${task.color} rounded-full`}></div>
                    <div>
                      <h3 className="font-medium text-gray-900">{task.title}</h3>
                      <p className="text-sm text-gray-500">{task.project}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-400">Updated {task.updated}</span>
                        <span className="text-xs text-gray-400">Due {task.due}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Projects */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Projects</h2>
            <p className="text-gray-600 mb-6">Your active projects</p>
            
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={index} className="p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-8 h-8 ${project.color} rounded-lg flex items-center justify-center`}>
                      <span className="text-white font-bold text-sm">{project.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-500">{project.members} members • {project.tasks} tasks</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{project.progress}% complete</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${project.progress > 0 ? 'bg-blue-600' : 'bg-gray-300'} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div> 
  )
}
