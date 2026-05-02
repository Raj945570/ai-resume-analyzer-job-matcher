import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

export function Loader({ message = "Processing..." }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="text-primary-500"
      >
        <Loader2 className="w-10 h-10" />
      </motion.div>
      <motion.p 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="font-medium text-slate-600 dark:text-slate-300"
      >
        {message}
      </motion.p>
    </div>
  )
}
