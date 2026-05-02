import { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : null;
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

  useEffect(() => {
    if (resumeData) {
      localStorage.setItem('resumeData', JSON.stringify(resumeData));
    } else {
      localStorage.removeItem('resumeData');
    }
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setAnalysisResult = (fileInfo, analysis) => {
    setResumeData({
      file: fileInfo,
      analysis: analysis,
      analyzedAt: new Date().toISOString(),
    });
  };

  const clearResume = () => {
    setResumeData(null);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setAnalysisResult,
      clearResume,
      theme,
      toggleTheme
    }}>
      {children}
    </ResumeContext.Provider>
  );
}

export const useResume = () => useContext(ResumeContext);
