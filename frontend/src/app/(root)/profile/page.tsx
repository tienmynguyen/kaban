"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth_context"
import ProfileEditForm from "@/components/ProfileEditForm"
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Calendar,
  RefreshCw,
  BarChart3,
  Folder,
  Camera,
  Settings,
  Activity,
  Edit
} from 'lucide-react'

export default function Profile() {
  return(  <></>)
  // const { user, logout, updateUser, isLoading } = useAuth()
  // const router = useRouter()
  // const [activeTab, setActiveTab] = useState('overview')
  // const [isEditing, setIsEditing] = useState(false)

  // useEffect(() => {
  //   if (!isLoading && !user) {
  //     router.push("/auth/login")
  //   }
  // }, [user, isLoading, router])

  // if (isLoading) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  //     </div>
  //   )
  // }

  // if (!user) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <div className="text-gray-500">Bạn chưa đăng nhập!</div>
  //     </div>
  //   )
  // }

  // // Mock data for the profile
  // const stats = [
  //   {
  //     title: "Total Tasks",
  //     value: "1",
  //     subtitle: "0 completed",
  //     icon: RefreshCw,
  //     color: "text-blue-600"
  //   },
  //   {
  //     title: "Completion Rate",
  //     value: "0%",
  //     subtitle: "",
  //     icon: BarChart3,
  //     color: "text-green-600",
  //     progress: 0
  //   },
  //   {
  //     title: "In Progress",
  //     value: "0",
  //     subtitle: "Active tasks",
  //     icon: Clock,
  //     color: "text-yellow-600"
  //   },
  //   {
  //     title: "Projects",
  //     value: "2",
  //     subtitle: "Involved in",
  //     icon: Folder,
  //     color: "text-purple-600"
  //   }
  // ]

  // const recentTasks = [
  //   {
  //     id: 1,
  //     title: "Implement Authentication",
  //     project: "Mobile App",
  //     updated: "7 months ago",
  //     status: "review",
  //     color: "bg-purple-500"
  //   }
  // ]

  // const projects = [
  //   {
  //     name: "Website Redesign",
  //     icon: "W",
  //     color: "bg-blue-500",
  //     tasks: 2,
  //     progress: 50
  //   },
  //   {
  //     name: "Mobile App",
  //     icon: "M",
  //     color: "bg-purple-500",
  //     tasks: 2,
  //     progress: 0
  //   }
  // ]

  // const tabs = [
  //   { id: 'overview', name: 'Overview', icon: Activity },
  //   { id: 'activity', name: 'Activity', icon: Clock },
  //   { id: 'settings', name: 'Settings', icon: Settings }
  // ]

  // const handleSaveProfile = (updatedUser: any) => {
  //   // Update the user in context
  //   updateUser(updatedUser)
  //   setIsEditing(false)
  // }

  // return (
  //   <Layout>
  //     <div className="space-y-6">
  //       {/* Header */}
  //       <div>
  //         <h1 className="text-3xl font-bold text-blue-600">Profile</h1>
  //         <p className="text-gray-600 mt-1">Manage your account and view your activity</p>
  //       </div>

  //       {/* User Information Card */}
  //       {isEditing ? (
  //         <ProfileEditForm 
  //           user={user}
  //           onSave={handleSaveProfile}
  //           onCancel={() => setIsEditing(false)}
  //         />
  //       ) : (
  //         <div className="bg-white rounded-lg shadow-sm border p-6">
  //           <div className="flex items-start justify-between">
  //             <div className="flex items-start space-x-6">
  //               <div className="relative">
  //                 <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
  //                   {user.image && user.image.startsWith('data:image') ? (
  //                     <img 
  //                       src={user.image} 
  //                       alt={user.name || user.email} 
  //                       className="w-24 h-24 rounded-full object-cover"
  //                       onError={(e) => {
  //                         // Fallback to initial if image fails to load
  //                         e.currentTarget.style.display = 'none'
  //                         e.currentTarget.nextElementSibling?.classList.remove('hidden')
  //                       }}
  //                     />
  //                   ) : null}
  //                   <span className={`text-gray-500 text-2xl font-medium ${user.image && user.image.startsWith('data:image') ? 'hidden' : ''}`}>
  //                     {((user.name || user.email || 'U').charAt(0).toUpperCase())}
  //                   </span>
  //                 </div>
  //                 <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
  //                   <Camera className="w-4 h-4 text-white" />
  //                 </button>
  //               </div>
                
  //               <div className="flex-1">
  //                 <h2 className="text-2xl font-bold text-gray-900">{user.name || 'John Doe'}</h2>
  //                 <p className="text-gray-600">{user.email}</p>
  //                 <div className="flex items-center space-x-4 mt-3">
  //                   <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
  //                     Admin
  //                   </span>
  //                   <div className="flex items-center space-x-1 text-gray-500">
  //                     <Calendar className="w-4 h-4" />
  //                     <span className="text-sm">Joined Jan 2024</span>
  //                   </div>
  //                 </div>
  //                 <p className="text-gray-600 mt-3">
  //                   Product Manager passionate about building great user experiences.
  //                 </p>
  //               </div>
  //             </div>
              
  //             <button
  //               onClick={() => setIsEditing(true)}
  //               className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
  //             >
  //               <Edit className="w-4 h-4" />
  //               <span>Edit Profile</span>
  //             </button>
  //           </div>
  //         </div>
  //       )}

  //       {/* Tabs */}
  //       <div className="bg-white rounded-lg shadow-sm border">
  //         <div className="border-b border-gray-200">
  //           <nav className="flex space-x-8 px-6">
  //             {tabs.map((tab) => {
  //               const Icon = tab.icon
  //               return (
  //                 <button
  //                   key={tab.id}
  //                   onClick={() => setActiveTab(tab.id)}
  //                   className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
  //                     activeTab === tab.id
  //                       ? 'border-blue-600 text-blue-600'
  //                       : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
  //                   }`}
  //                 >
  //                   <Icon className="w-4 h-4" />
  //                   <span>{tab.name}</span>
  //                 </button>
  //               )
  //             })}
  //           </nav>
  //         </div>

  //         <div className="p-6">
  //           {activeTab === 'overview' && (
  //             <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
  //               {/* Statistics */}
  //               <div className="lg:col-span-1 space-y-6">
  //                 {stats.map((stat, index) => {
  //                   const Icon = stat.icon
  //                   return (
  //                     <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
  //                       <div className="flex items-center justify-between mb-2">
  //                         <Icon className="w-4 h-4 text-gray-400" />
  //                       </div>
  //                       <div>
  //                         <p className="text-sm font-medium text-gray-600">{stat.title}</p>
  //                         <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
  //                         {stat.subtitle && (
  //                           <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
  //                         )}
  //                       </div>
  //                       {stat.progress !== undefined && (
  //                         <div className="mt-3">
  //                           <div className="w-full bg-gray-200 rounded-full h-2">
  //                             <div 
  //                               className="bg-blue-600 h-2 rounded-full transition-all duration-300"
  //                               style={{ width: `${stat.progress}%` }}
  //                             ></div>
  //                           </div>
  //                         </div>
  //                       )}
  //                     </div>
  //                   )
  //                 })}
  //               </div>

  //               {/* Recent Tasks */}
  //               <div className="lg:col-span-1">
  //                 <h3 className="text-lg font-semibold text-gray-900 mb-2">Recent Tasks</h3>
  //                 <p className="text-gray-600 text-sm mb-4">Your latest task updates</p>
                  
  //                 <div className="space-y-3">
  //                   {recentTasks.map((task) => (
  //                     <div key={task.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
  //                       <div className="flex items-center space-x-3">
  //                         <div className={`w-3 h-3 ${task.color} rounded-full`}></div>
  //                         <div>
  //                           <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
  //                           <p className="text-xs text-gray-500">{task.updated}</p>
  //                         </div>
  //                       </div>
  //                       <button className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
  //                         {task.status}
  //                       </button>
  //                     </div>
  //                   ))}
  //                 </div>
  //               </div>

  //               {/* My Projects */}
  //               <div className="lg:col-span-2">
  //                 <h3 className="text-lg font-semibold text-gray-900 mb-2">My Projects</h3>
  //                 <p className="text-gray-600 text-sm mb-4">Projects you're involved in</p>
                  
  //                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  //                   {projects.map((project, index) => (
  //                     <div key={index} className="p-4 border border-gray-100 rounded-lg">
  //                       <div className="flex items-center space-x-3 mb-3">
  //                         <div className={`w-8 h-8 ${project.color} rounded-full flex items-center justify-center`}>
  //                           <span className="text-white font-bold text-sm">{project.icon}</span>
  //                         </div>
  //                         <div>
  //                           <h4 className="font-medium text-gray-900">{project.name}</h4>
  //                           <p className="text-sm text-gray-500">{project.tasks} tasks • {project.progress}% complete</p>
  //                         </div>
  //                       </div>
  //                       <div className="w-full bg-gray-200 rounded-full h-2">
  //                         <div 
  //                           className={`${project.progress > 0 ? 'bg-blue-600' : 'bg-gray-300'} h-2 rounded-full transition-all duration-300`}
  //                           style={{ width: `${project.progress}%` }}
  //                         ></div>
  //                       </div>
  //                     </div>
  //                   ))}
  //                 </div>
  //               </div>
  //             </div>
  //           )}

  //           {activeTab === 'activity' && (
  //             <div className="text-center py-12">
  //               <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
  //               <h3 className="text-lg font-medium text-gray-900 mb-2">No activity yet</h3>
  //               <p className="text-gray-500">Your activity will appear here once you start working on tasks.</p>
  //             </div>
  //           )}

  //           {activeTab === 'settings' && (
  //             <div className="text-center py-12">
  //               <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
  //               <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
  //               <p className="text-gray-500">Account settings and preferences will be available here.</p>
  //             </div>
  //           )}
  //         </div>
  //       </div>
  //     </div>
  //   </Layout>
  // )
} 