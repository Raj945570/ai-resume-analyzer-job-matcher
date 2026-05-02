import { forwardRef } from "react"
import { cn } from "../../utils/cn"

const Card = forwardRef(({ className, glass = false, dark = false, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border p-6",
        glass ? (dark ? "glass-dark" : "glass") : "bg-white border-slate-100 shadow-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
})

Card.displayName = "Card"

export { Card }
