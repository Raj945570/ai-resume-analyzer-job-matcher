import { forwardRef } from "react"
import { motion } from "framer-motion"
import { cn } from "../../utils/cn"

const Button = forwardRef(({ className, variant = "primary", size = "default", children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50"
  
  const variants = {
    primary: "bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-md hover:shadow-lg hover:from-primary-700 hover:to-indigo-700",
    secondary: "bg-white text-slate-900 shadow-sm border border-slate-200 hover:bg-slate-50",
    outline: "border-2 border-primary-600 text-primary-600 hover:bg-primary-50",
    ghost: "hover:bg-slate-100 hover:text-slate-900 text-slate-600",
  }
  
  const sizes = {
    default: "h-11 px-6 py-2",
    sm: "h-9 px-4 text-sm",
    lg: "h-14 px-8 text-lg",
    icon: "h-11 w-11",
  }

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
})

Button.displayName = "Button"

export { Button }
