import { useState, useRef, useEffect } from "react"
import { ArrowRight, Loader2, ArrowLeft } from "lucide-react"
import { Button } from "../ui/Button"
import toast from "react-hot-toast"

export function OTPVerification({ onVerify, onBack, isLoading, email }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [timer, setTimer] = useState(30)
  const inputRefs = useRef([])

  useEffect(() => {
    let interval = null
    if (timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000)
    }
    return () => clearInterval(interval)
  }, [timer])

  const handleChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (index, e) => {
    // Move to previous input on Backspace if current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text/plain').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newOtp = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i]
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = pastedData[i]
      }
    }
    setOtp(newOtp)
    
    // Focus the next empty input or the last input
    const nextIndex = pastedData.length < 6 ? pastedData.length : 5
    inputRefs.current[nextIndex].focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const otpValue = otp.join("")
    if (otpValue.length < 6) {
      toast.error("Please enter all 6 digits.")
      return
    }
    onVerify(otpValue)
  }

  const handleResend = () => {
    setTimer(30)
    toast.success("New OTP sent to your email/phone.")
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Verify your email</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          We've sent a 6-digit code to <span className="font-medium text-slate-700 dark:text-slate-300">{email || "your email"}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className="w-12 h-14 text-center text-xl font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all dark:text-white"
            />
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Verifying...</> : <><span className="flex items-center gap-2">Verify OTP <ArrowRight className="w-4 h-4" /></span></>}
          </Button>

          <Button type="button" variant="ghost" onClick={onBack} disabled={isLoading}>
            <span className="flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back to Signup</span>
          </Button>
        </div>
      </form>

      <div className="text-center text-sm">
        {timer > 0 ? (
          <p className="text-slate-500 dark:text-slate-400">
            Resend code in <span className="font-medium text-primary-600 dark:text-primary-400">00:{timer.toString().padStart(2, '0')}</span>
          </p>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">
            Didn't receive the code?{" "}
            <button onClick={handleResend} className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
              Resend OTP
            </button>
          </p>
        )}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-xs text-blue-600 dark:text-blue-400 text-center border border-blue-100 dark:border-blue-800">
        Demo tip: Use <b>123456</b> to verify.
      </div>
    </div>
  )
}
