import { motion } from "framer-motion"

export function ScoreRing({ score, size = 160, strokeWidth = 8, title, subtitle }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative flex items-center justify-center mb-4" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90 transform" viewBox={`0 0 ${size} ${size}`}>
          <circle 
            cx={size/2} cy={size/2} r={radius} 
            fill="none" stroke="currentColor" strokeWidth={strokeWidth} 
            className="text-slate-100 dark:text-slate-800" 
          />
          <motion.circle 
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            cx={size/2} cy={size/2} r={radius} 
            fill="none" stroke="currentColor" strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            className="text-primary-500 stroke-current"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-slate-900 dark:text-white">{score}</span>
          <span className="text-sm font-medium text-slate-500">/ 100</span>
        </div>
      </div>
      {title && <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{title}</h3>}
      {subtitle && <p className="text-sm text-slate-500 mt-2">{subtitle}</p>}
    </div>
  )
}
