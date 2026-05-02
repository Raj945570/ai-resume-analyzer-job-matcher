import { Outlet } from "react-router-dom"
import { Navbar } from "../components/Navbar"

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 blur-[120px] pointer-events-none" />
      
      <Navbar />
      <main className="flex-1 pt-24">
        <Outlet />
      </main>
    </div>
  )
}
