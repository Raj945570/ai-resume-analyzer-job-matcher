import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles } from "lucide-react"
import toast from "react-hot-toast"
import { Card } from "../../components/ui/Card"
import { SignupForm } from "../../components/auth/SignupForm"
import { OTPVerification } from "../../components/auth/OTPVerification"
import { PasswordSetup } from "../../components/auth/PasswordSetup"
import { useAuth } from "../../context/AuthContext"

export function Signup() {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [userData, setUserData] = useState(null)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const handleSignupStep1 = (data) => {
    setIsLoading(true)
    // Simulate sending OTP API call
    setTimeout(() => {
      setIsLoading(false)
      setUserData(data)
      setStep(2)
      toast.success("OTP sent successfully!")
    }, 1500)
  }

  const handleVerifyOTP = (otp) => {
    setIsLoading(true)
    // Simulate verifying OTP
    setTimeout(() => {
      setIsLoading(false)
      if (otp === "123456") {
        toast.success("OTP Verified!")
        setStep(3)
      } else {
        toast.error("Invalid OTP. Try 123456.")
      }
    }, 1500)
  }

  const handlePasswordSetup = (password) => {
    setIsLoading(true)
    // Simulate final account creation
    setTimeout(() => {
      setIsLoading(false)
      
      const success = signup({ ...userData, password })
      
      if (success) {
        toast.success("Account created successfully!")
        navigate("/dashboard")
      } else {
        toast.error("Email already exists. Try logging in.")
        navigate("/login")
      }
    }, 2000)
  }

  // Animation variants
  const slideVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10 flex flex-col">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="bg-primary-600 text-white p-2 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">AI Resume</span>
          </Link>
          
          {step === 1 && (
            <>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Create an account</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Get started with AI Resume Analyzer.</p>
            </>
          )}
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                  step >= s ? 'bg-primary-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-8 h-1 rounded-full transition-colors duration-300 ${step > s ? 'bg-primary-600' : 'bg-slate-200 dark:bg-slate-800'}`} />}
              </div>
            ))}
          </div>
        </div>

        <Card glass className="p-8 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={slideVariants} initial="initial" animate="animate" exit="exit">
                <SignupForm onSubmit={handleSignupStep1} isLoading={isLoading} />
              </motion.div>
            )}
            
            {step === 2 && (
              <motion.div key="step2" variants={slideVariants} initial="initial" animate="animate" exit="exit">
                <OTPVerification 
                  email={userData?.email}
                  onVerify={handleVerifyOTP} 
                  onBack={() => setStep(1)}
                  isLoading={isLoading} 
                />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={slideVariants} initial="initial" animate="animate" exit="exit">
                <PasswordSetup onSubmit={handlePasswordSetup} isLoading={isLoading} />
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
        
        {step === 1 && (
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            Already have an account? <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Log in</Link>
          </p>
        )}
      </div>
    </div>
  )
}
