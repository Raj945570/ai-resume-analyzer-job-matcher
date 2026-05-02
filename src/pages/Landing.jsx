import { motion } from "framer-motion"
import { ArrowRight, FileSearch, Target, Zap } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"

export function Landing() {
  const features = [
    {
      icon: <FileSearch className="w-6 h-6 text-primary-500" />,
      title: "AI Resume Analysis",
      description: "Get instant feedback on your resume format, keywords, and overall impact score."
    },
    {
      icon: <Target className="w-6 h-6 text-indigo-500" />,
      title: "Skill Gap Detection",
      description: "Identify missing skills compared to industry standards for your target role."
    },
    {
      icon: <Zap className="w-6 h-6 text-fuchsia-500" />,
      title: "Smart Suggestions",
      description: "Actionable AI-driven tips to rewrite bullet points and improve your hireability."
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  }

  return (
    <div className="px-6 pb-20">
      <div className="max-w-5xl mx-auto text-center pt-20 pb-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-slate-700 mb-4">
            <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
            AI-Powered Career Growth
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
            Analyze Your Resume & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-indigo-600 to-fuchsia-600">
              Get Job Matches Instantly
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Upload your resume, compare it against your dream job description, and let our AI provide actionable insights to land your next interview.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/upload">
              <Button size="lg" className="w-full sm:w-auto gap-2">
                Upload Resume <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/job-matcher">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Try Job Matcher
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card glass className="h-full hover:-translate-y-1 transition-transform duration-300">
                <div className="h-12 w-12 rounded-2xl bg-primary-50 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
