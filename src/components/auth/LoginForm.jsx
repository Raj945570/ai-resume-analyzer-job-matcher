import { useState } from "react"
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "../ui/Button"

export function LoginForm({ onSubmit, isLoading }) {
  const [emailOrPhone, setEmailOrPhone] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ emailOrPhone, password })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address or Phone</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Mail className="h-5 w-5" />
          </div>
          <input 
            type="text" 
            required
            value={emailOrPhone}
            onChange={(e) => setEmailOrPhone(e.target.value)}
            placeholder="you@example.com or 1234567890" 
            className="w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
          <button type="button" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">Forgot password?</button>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Lock className="h-5 w-5" />
          </div>
          <input 
            type="password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••" 
            className="w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input 
          id="remember-me" 
          name="remember-me" 
          type="checkbox" 
          className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-600" 
        />
        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
          Remember me
        </label>
      </div>

      <Button type="submit" className="w-full mt-4" disabled={isLoading}>
        {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Signing in...</> : <><span className="flex items-center gap-2">Login <ArrowRight className="w-4 h-4" /></span></>}
      </Button>
    </form>
  )
}
