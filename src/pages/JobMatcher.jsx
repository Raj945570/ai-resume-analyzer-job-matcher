import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Sparkles, Check, X, FileText, History, Calendar, Target } from "lucide-react"
import { Link } from "react-router-dom"
import { useResume } from "../context/ResumeContext"
import { Button } from "../components/ui/Button"
import { Card } from "../components/ui/Card"
import { Loader } from "../components/ui/Loader"
import { ScoreRing } from "../components/ui/ScoreRing"
import toast from "react-hot-toast"

export function JobMatcher() {
  const { resumeData } = useResume()
  const [jobDescription, setJobDescription] = useState("")
  const [jobTitle, setJobTitle] = useState("")
  const [isMatching, setIsMatching] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)

  const fetchHistory = async () => {
    setIsLoadingHistory(true)
    try {
      const userString = localStorage.getItem("user")
      const user = userString ? JSON.parse(userString) : { email: 'guest' }
      
      const response = await fetch(`http://localhost:5000/api/history/job-match/${user.email}`)
      if (response.ok) {
        const data = await response.json()
        setHistory(data)
      }
    } catch (error) {
      console.error("Failed to fetch history", error)
    } finally {
      setIsLoadingHistory(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  if (!resumeData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 text-slate-400">
          <FileText className="w-12 h-12" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Resume Uploaded</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8">
          You need to upload a resume first before you can compare it against job descriptions.
        </p>
        <Link to="/upload">
          <Button size="lg">Upload Resume Now</Button>
        </Link>
      </div>
    )
  }

  const handleMatch = () => {
    if (!jobDescription.trim() || !jobTitle.trim()) {
      toast.error("Please provide both a Job Title and a Job Description.")
      return
    }
    
    setIsMatching(true)
    // Simulate AI API Call based on user's resume
    setTimeout(async () => {
      setIsMatching(false)
      const baseScore = resumeData.analysis.score;
      // Generate a match score somewhat related to their base score
      const matchScore = Math.max(40, Math.min(95, baseScore - Math.floor(Math.random() * 20)));
      
      const matchData = {
        score: matchScore,
        matchingSkills: resumeData.analysis.skills.found.slice(0, 3),
        missingSkills: ["GraphQL", "System Design", "Agile"], // Mocked
        summary: matchScore > 75 
          ? "You are a strong match for this role based on your current resume!"
          : "You might want to tailor your resume to highlight the missing keywords before applying."
      }

      setResult(matchData)

      // Save to history
      const userString = localStorage.getItem("user")
      const user = userString ? JSON.parse(userString) : { email: 'guest' }
      
      try {
        await fetch('http://localhost:5000/api/history/save-job-match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user.email,
            jobTitle: jobTitle,
            matchScore: matchData.score,
            matchedSkills: matchData.matchingSkills,
            missingSkills: matchData.missingSkills,
            insights: [matchData.summary]
          })
        });
        toast.success("Job match saved to history!")
        fetchHistory() // Refresh the history list
      } catch (error) {
        console.error("Failed to save job match history:", error)
      }
    }, 2000)
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Job Matcher</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Comparing <span className="font-medium text-slate-700 dark:text-slate-300">{resumeData.file.name}</span> against a job description.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card glass className="flex flex-col">
          <div className="mb-4">
            <label htmlFor="jobTitle" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Job Title
            </label>
            <input
              id="jobTitle"
              type="text"
              className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 outline-none transition-colors dark:text-white mb-2"
              placeholder="e.g. Senior Frontend Developer"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>
          <div className="flex-1 mb-6">
            <label htmlFor="jd" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Job Description
            </label>
            <textarea
              id="jd"
              rows={8}
              className="w-full resize-none rounded-xl border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 px-4 py-3 text-sm focus:border-primary-500 focus:ring-primary-500 outline-none transition-colors dark:text-white"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
          <Button 
            className="w-full" 
            onClick={handleMatch}
            disabled={isMatching || !jobDescription.trim() || !jobTitle.trim()}
          >
            <Search className="w-5 h-5 mr-2" /> Analyze Match
          </Button>
        </Card>

        {/* Results Section */}
        <Card glass className="flex flex-col relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {!result && !isMatching && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-slate-400 dark:text-slate-500 z-10"
              >
                <Target className="w-12 h-12 mb-4 opacity-50 text-indigo-400" />
                <p>Provide a title and description, then click analyze to see your score and missing keywords.</p>
              </motion.div>
            )}

            {isMatching && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm"
              >
                <Loader message="Running AI Match Analysis..." />
              </motion.div>
            )}

            {result && !isMatching && (
              <motion.div 
                key="results"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-6 h-full flex flex-col justify-center py-4"
              >
                <div className="text-center pb-6 border-b border-slate-100 dark:border-slate-800">
                  <ScoreRing score={result.score} size={120} strokeWidth={6} />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-4">Match Score</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 px-4">{result.summary}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Matching Skills</h4>
                    <ul className="space-y-2">
                      {result.matchingSkills.map(skill => (
                        <li key={skill} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Missing Skills</h4>
                    <ul className="space-y-2">
                      {result.missingSkills.map(skill => (
                        <li key={skill} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <X className="w-4 h-4 text-red-500 shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>

      {/* History Section */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 mb-6">
          <History className="w-6 h-6 text-primary-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Job Match History</h2>
        </div>
        
        {isLoadingHistory ? (
          <div className="text-center py-10 text-slate-500">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-10 text-slate-500 dark:text-slate-400 bg-white/30 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-700">
            No past job matches found. Analyze a job description to start tracking!
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <Card key={item._id} className="p-5 hover:border-primary-400 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-slate-900 dark:text-white truncate pr-4" title={item.jobTitle}>
                    {item.jobTitle}
                  </h3>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm ${
                    item.matchScore >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                    item.matchScore >= 60 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {item.matchScore}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
                
                <div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {item.insights?.[0] || "No insights available."}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
