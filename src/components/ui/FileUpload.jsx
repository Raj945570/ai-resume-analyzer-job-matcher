import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { UploadCloud, FileType, CheckCircle2, Loader2, X } from "lucide-react"
import toast from "react-hot-toast"
import { Button } from "./Button"
import { cn } from "../../utils/cn"

export function FileUpload({ onUpload, isUploading }) {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState(null)
  const fileInputRef = useRef(null)

  const allowedTypes = [
    "application/pdf", 
    "application/msword", 
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ]
  const maxSize = 10 * 1024 * 1024 // 10MB

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return false
    
    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error("Please upload a PDF or Word document.")
      return false
    }
    
    if (selectedFile.size > maxSize) {
      toast.error("File size must be less than 10MB.")
      return false
    }

    setFile(selectedFile)
    return true
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0])
    }
  }

  const handleProcess = () => {
    if (file) onUpload(file)
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all duration-200",
        isDragging ? "border-primary-500 bg-primary-50/50 dark:bg-primary-900/20" : "border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-500 hover:bg-slate-50 dark:hover:bg-slate-800/50",
        file ? "border-primary-200 dark:border-primary-800 bg-primary-50/30 dark:bg-primary-900/10" : ""
      )}
    >
      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="upload-prompt"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-500">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">Drag & drop your resume</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Supports PDF, DOCX up to 10MB</p>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
            />
            <Button onClick={() => fileInputRef.current?.click()} variant="secondary" disabled={isUploading}>
              Browse Files
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="file-info"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md"
          >
            <div className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-xl p-4 flex items-center gap-4 mb-8 relative">
              <div className="bg-primary-50 dark:bg-primary-900/30 p-3 rounded-lg text-primary-600 dark:text-primary-400">
                <FileType className="w-6 h-6" />
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="font-semibold text-slate-900 dark:text-white truncate">{file.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!isUploading && (
                <button 
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="absolute -top-2 -right-2 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 rounded-full p-1 hover:scale-110 transition-transform"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex justify-center">
              <Button 
                size="lg" 
                className="w-full sm:w-auto min-w-[200px]"
                onClick={handleProcess}
                disabled={isUploading}
              >
                {isUploading ? (
                  <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</>
                ) : (
                  <><CheckCircle2 className="w-5 h-5 mr-2" /> Analyze Resume</>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
