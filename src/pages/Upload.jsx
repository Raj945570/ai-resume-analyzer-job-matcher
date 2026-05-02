import { useState } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { Card } from "../components/ui/Card"
import { FileUpload } from "../components/ui/FileUpload"
import { useResume } from "../context/ResumeContext"

export function Upload() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const navigate = useNavigate()
  const { setAnalysisResult } = useResume()

  const handleUpload = async (file) => {
    setIsAnalyzing(true)
    
    try {
      const formData = new FormData()
      formData.append('resume', file)

      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to analyze resume from server.')
      }

      const analysisData = await response.json()
      
      // Save analysis to history DB
      const userString = localStorage.getItem("user")
      const user = userString ? JSON.parse(userString) : { email: 'guest' }
      
      await fetch('http://localhost:5000/api/history/save-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.email, // Using email as reference for now
          resumeName: file.name,
          score: analysisData.score,
          skills: analysisData.skills,
          missingSkills: analysisData.missingSkills,
          suggestions: analysisData.suggestions
        })
      }).catch(err => console.error("History save failed:", err));

      // Map the backend API response to match the expected format for the context/UI
      const analysis = {
        score: analysisData.score,
        skills: {
          found: analysisData.skills,
          missing: analysisData.missingSkills
        },
        // We'll wrap all backend suggestions as medium priority for the UI
        suggestions: analysisData.suggestions.map(s => ({ type: "medium", text: s }))
      }
      
      setAnalysisResult({
        name: file.name,
        size: file.size,
        type: file.type
      }, analysis)
      
      toast.success("Resume analyzed successfully!")
      navigate("/dashboard")
    } catch (error) {
      console.error(error)
      toast.error(error.message || "Failed to connect to the backend server.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto pt-10 px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Upload Your Resume</h1>
        <p className="text-slate-600 dark:text-slate-400">Upload your PDF file to get instant AI-powered feedback.</p>
      </div>

      <Card glass className="p-4 md:p-8">
        <FileUpload onUpload={handleUpload} isUploading={isAnalyzing} />
      </Card>
    </div>
  )
}
