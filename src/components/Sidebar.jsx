import { NavLink, useNavigate } from "react-router-dom"
import { LayoutDashboard, FileText, Briefcase, Settings, LogOut } from "lucide-react"
import toast from "react-hot-toast"
import { useResume } from "../context/ResumeContext"
import { useAuth } from "../context/AuthContext"
import { cn } from "../utils/cn"

export function Sidebar() {
  const navigate = useNavigate()
  const { clearResume } = useResume()
  const { logout } = useAuth()

  const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Resume Analysis", path: "/dashboard/analysis", icon: FileText },
    { name: "Job Matcher", path: "/job-matcher", icon: Briefcase },
    { name: "Settings", path: "/dashboard/settings", icon: Settings },
  ]

  const handleLogout = () => {
    localStorage.removeItem("user")
    if (logout) logout()
    toast.success("Logged out successfully")
    navigate("/login")
  }

  return (
    <aside className="w-64 glass border-y-0 border-l-0 min-h-screen fixed left-0 top-0 pt-24 pb-8 px-4 flex flex-col z-40 hidden md:flex">
      <div className="flex-1 space-y-2">
        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 px-3">
          Menu
        </div>
        {links.map((link) => {
          const Icon = link.icon
          return (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/dashboard"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive
                    ? "bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white"
                )
              }
            >
              <Icon className="w-5 h-5" />
              {link.name}
            </NavLink>
          )
        })}
      </div>
      
      <div className="mt-auto">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 w-full text-left"
        >
          <LogOut className="w-5 h-5" />
          Log out
        </button>
      </div>
    </aside>
  )
}
