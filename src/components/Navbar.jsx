import { NavLink, Link, useNavigate } from "react-router-dom"
import { Sparkles, UploadCloud, LayoutDashboard, LogOut, User } from "lucide-react"
import { Button } from "./ui/Button"
import { cn } from "../utils/cn"
import toast from "react-hot-toast"
import { useAuth } from "../context/AuthContext"

export function Navbar() {
  const navigate = useNavigate()
  const { logout } = useAuth()

  // Check login status directly from localStorage
  const userString = localStorage.getItem("user")
  const user = userString ? JSON.parse(userString) : null
  const isLoggedIn = !!user

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("user")
    logout() // Sync with context if needed
    toast.success("Logged out successfully")
    // Redirect to Login page
    navigate("/login")
  }

  // Define navigation links based on auth state
  const navLinks = [
    { name: "Home", path: "/", icon: Sparkles }
  ]
  
  // We can show Upload to everyone, but it will redirect to login if clicked while logged out
  navLinks.push({ name: "Upload", path: "/upload", icon: UploadCloud })

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 rounded-none md:rounded-full md:top-4 md:left-1/2 md:-translate-x-1/2 md:max-w-5xl px-6 py-3 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-primary-600 text-white p-2 rounded-xl group-hover:bg-primary-700 transition-colors">
          <Sparkles className="w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
          AI Resume
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-1">
        {navLinks.map((link) => {
          const Icon = link.icon
          return (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) => cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                isActive 
                  ? "bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <Icon className="w-4 h-4" />
              {link.name}
            </NavLink>
          )
        })}
      </div>

      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <>
            <div className="hidden lg:flex items-center gap-2 mr-2 border-r border-slate-200 dark:border-slate-700 pr-4">
              <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-700 dark:text-primary-400 font-semibold text-sm">
                <User className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate max-w-[100px]">
                {user.fullName || "Profile"}
              </span>
            </div>
            <Link to="/dashboard">
              <Button size="sm">Dashboard</Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="hidden sm:flex" title="Logout">
              <LogOut className="w-4 h-4" /> Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Signup</Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}
