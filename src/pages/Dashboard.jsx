import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { CheckCircle2, XCircle, AlertCircle, TrendingUp, FileText, History, Calendar } from "lucide-react"
import { useResume } from "../context/ResumeContext"
import { Card } from "../components/ui/Card"
import { ScoreRing } from "../components/ui/ScoreRing"
import { Button } from "../components/ui/Button"

export function Dashboard() {
  const { resumeData } = useResume()
  const [history, setHistory] = useState([])
  const [isLoadingHistory, setIsLoadingHistory] = useState(true)

  useEffect(() => {
    const fetchHistory = async () => {
      setIsLoadingHistory(true)
      try {
        const userString = localStorage.getItem("user")
        const user = userString ? JSON.parse(userString) : { email: 'guest' }
        
        const response = await fetch(`http://localhost:5000/api/history/analysis/${user.email}`)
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

    fetchHistory()
  }, [])

  return (
    <div className="space-y-10">
      
      {/* Current Session Analysis */}
      {!resumeData ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center px-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl bg-slate-50/50 dark:bg-slate-800/20">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4 text-slate-400">
            <FileText className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Active Resume Session</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
            Upload a resume right now to get instant feedback and analyze it against your job requirements.
          </p>
          <Link to="/upload">
            <Button>Upload Resume</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Current Analysis</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Results for <span className="font-semibold">{resumeData.file.name}</span>
              </p>
            </div>
            <Link to="/upload">
              <Button variant="outline" size="sm">Upload New Resume</Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Score Card */}
            <Card glass className="flex flex-col items-center justify-center p-8 lg:col-span-1">
              <ScoreRing 
                score={resumeData.analysis.score} 
                title={resumeData.analysis.score >= 80 ? "Great Fit!" : resumeData.analysis.score >= 60 ? "Good Potential" : "Needs Improvement"}
                subtitle={`Your resume scores higher than ${resumeData.analysis.score - 7}% of applicants in your field.`}
              />
            </Card>

            {/* Skills Card */}
            <div className="lg:col-span-2 space-y-6 flex flex-col">
              <Card glass className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Skills Analysis</h3>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Detected Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.analysis.skills.found.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/50 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-red-500" /> Missing Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {resumeData.analysis.skills.missing.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-800/50 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Suggestions */}
          <Card glass>
            <div className="flex items-center gap-2 mb-6">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">AI Suggestions to Improve</h3>
            </div>
            <div className="space-y-4">
              {resumeData.analysis.suggestions.map((suggestion, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                  <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                    suggestion.type === 'high' ? 'bg-red-500' : 
                    suggestion.type === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                  }`} />
                  <p className="text-sm text-slate-700 dark:text-slate-300">{suggestion.text}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* History Section */}
      <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 mb-6">
          <History className="w-6 h-6 text-primary-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Analysis History</h2>
        </div>
        
        {isLoadingHistory ? (
          <div className="text-center py-10 text-slate-500">Loading history...</div>
        ) : history.length === 0 ? (
          <div className="text-center py-10 text-slate-500 dark:text-slate-400 bg-white/30 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-700">
            No past analyses found. Upload a resume to get started!
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((item) => (
              <Card key={item._id} className="p-5 hover:border-primary-400 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-semibold text-slate-900 dark:text-white truncate pr-4" title={item.resumeName}>
                    {item.resumeName}
                  </h3>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm ${
                    item.score >= 80 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                    item.score >= 60 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {item.score}
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-4">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </div>
                
                <div>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Detected Skills:</p>
                  <div className="flex flex-wrap gap-1">
                    {item.skills.slice(0, 4).map(skill => (
                      <span key={skill} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                        {skill}
                      </span>
                    ))}
                    {item.skills.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                        +{item.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
