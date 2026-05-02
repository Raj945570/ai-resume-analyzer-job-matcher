import { useState, useEffect } from "react"
import { Lock, Eye, EyeOff, Check, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "../ui/Button"
import toast from "react-hot-toast"

export function PasswordSetup({ onSubmit, isLoading }) {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  
  const [strength, setStrength] = useState(0)
  const [checks, setChecks] = useState({
    length: false,
    number: false,
    special: false
  })

  // Evaluate password strength in real-time
  useEffect(() => {
    const newChecks = {
      length: password.length >= 8,
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    }
    setChecks(newChecks)
    
    let score = 0
    if (newChecks.length) score += 1
    if (newChecks.number) score += 1
    if (newChecks.special) score += 1
    
    setStrength(score)
  }, [password])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (strength < 2) {
      toast.error("Please choose a stronger password.")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.")
      return
    }

    onSubmit(password)
  }

  const strengthColors = ["bg-slate-200 dark:bg-slate-700", "bg-red-500", "bg-amber-500", "bg-emerald-500"]
  const strengthLabels = ["Weak", "Weak", "Medium", "Strong"]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Secure your account</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Create a strong password for your new account.</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Create Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-5 w-5" />
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full pl-10 pr-10 py-2.5 bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          
          {/* Strength Indicator */}
          {password && (
            <div className="pt-2">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3].map(level => (
                  <div key={level} className={`h-1.5 flex-1 rounded-full ${level <= strength ? strengthColors[strength] : strengthColors[0]} transition-colors duration-300`} />
                ))}
              </div>
              <p className={`text-xs ${password ? (strength === 3 ? 'text-emerald-500' : strength === 2 ? 'text-amber-500' : 'text-red-500') : 'text-slate-500'} font-medium`}>
                {strengthLabels[strength]}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Confirm Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="h-5 w-5" />
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••" 
              className={`w-full pl-10 pr-4 py-2.5 bg-white/50 dark:bg-slate-800/50 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white ${confirmPassword && password !== confirmPassword ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'}`}
            />
          </div>
          {confirmPassword && password !== confirmPassword && (
            <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
          )}
        </div>
      </div>

      <div className="space-y-2 py-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Check className={`w-3.5 h-3.5 ${checks.length ? 'text-emerald-500' : ''}`} /> Minimum 8 characters
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Check className={`w-3.5 h-3.5 ${checks.number ? 'text-emerald-500' : ''}`} /> Contains a number
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Check className={`w-3.5 h-3.5 ${checks.special ? 'text-emerald-500' : ''}`} /> Contains a special character
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating Account...</> : <><span className="flex items-center gap-2">Create Account <ArrowRight className="w-4 h-4" /></span></>}
      </Button>
    </form>
  )
}
