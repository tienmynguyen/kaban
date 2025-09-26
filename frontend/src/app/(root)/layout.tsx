"use client"

import Sidebar from "@/components/Sidebar"

const Layout = ({ children }: Readonly<{ children: React.ReactNode }>) => {

  return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64 overflow-auto">
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
  )
}

export default Layout 