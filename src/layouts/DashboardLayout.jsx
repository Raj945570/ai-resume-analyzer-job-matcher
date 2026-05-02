import { Outlet } from "react-router-dom"
import { Navbar } from "../components/Navbar"
import { Sidebar } from "../components/Sidebar"

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 relative flex">
      <Navbar />
      <Sidebar />
      <main className="flex-1 md:pl-64 pt-24 min-h-screen">
        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
