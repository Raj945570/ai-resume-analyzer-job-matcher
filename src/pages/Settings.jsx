import { motion } from "framer-motion"
import { Moon, Sun, User, Bell } from "lucide-react"
import { useResume } from "../context/ResumeContext"
import { Card } from "../components/ui/Card"
import { Button } from "../components/ui/Button"
import toast from "react-hot-toast"

export function Settings() {
  const { theme, toggleTheme } = useResume()

  const handleSave = () => {
    toast.success("Settings saved successfully!")
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your account preferences and appearance.</p>
      </div>

      <div className="grid gap-6">
        {/* Appearance Settings */}
        <Card glass>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
              {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Appearance</h2>
          </div>
          
          <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle between light and dark themes</p>
            </div>
            <button 
              onClick={() => {
                toggleTheme();
                toast.success(`${theme === 'light' ? 'Dark' : 'Light'} mode enabled`);
              }}
              className={`w-14 h-7 rounded-full p-1 transition-colors ${theme === 'dark' ? 'bg-primary-600' : 'bg-slate-200'}`}
            >
              <motion.div 
                layout
                className="w-5 h-5 rounded-full bg-white shadow-sm"
                animate={{ x: theme === 'dark' ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </Card>

        {/* Profile Settings */}
        <Card glass>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary-50 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400">
              <User className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Profile Information</h2>
          </div>
          
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input type="text" defaultValue="John Doe" className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none dark:text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
              <input type="email" defaultValue="john@example.com" disabled className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-slate-500 cursor-not-allowed" />
            </div>
            <Button onClick={handleSave} className="mt-4">Save Changes</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
