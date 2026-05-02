import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import toast from "react-hot-toast"
import { Card } from "../../components/ui/Card"
import { LoginForm } from "../../components/auth/LoginForm"
import { useAuth } from "../../context/AuthContext"

export function Login() {
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLoginSubmit = (credentials) => {
    setIsLoading(true)
    
    // Simulate login API call
    setTimeout(() => {
      setIsLoading(false)
      
      const success = login(credentials.emailOrPhone, credentials.password)
      
      if (success) {
        toast.success("Welcome back!")
        navigate("/dashboard")
      } else {
        toast.error("Invalid email or password.")
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="bg-primary-600 text-white p-2 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">AI Resume</span>
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Enter your details to access your dashboard.</p>
        </div>

        <Card glass className="p-8">
          <LoginForm onSubmit={handleLoginSubmit} isLoading={isLoading} />
        </Card>
        
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
          Don't have an account? <Link to="/signup" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Sign up for free</Link>
        </p>
      </motion.div>
    </div>
  )
}
