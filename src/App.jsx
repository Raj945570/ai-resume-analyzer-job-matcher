import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import { ResumeProvider } from "./context/ResumeContext"
import { AuthProvider } from "./context/AuthContext"
import { MainLayout } from "./layouts/MainLayout"
import { DashboardLayout } from "./layouts/DashboardLayout"
import { Landing } from "./pages/Landing"
import { Upload } from "./pages/Upload"
import { Dashboard } from "./pages/Dashboard"
import { JobMatcher } from "./pages/JobMatcher"
import { Login } from "./pages/auth/Login"
import { Signup } from "./pages/auth/Signup"
import { Settings } from "./pages/Settings"
import { ProtectedRoute } from "./components/auth/ProtectedRoute"
import { PublicRoute } from "./components/auth/PublicRoute"

function App() {
  return (
    <AuthProvider>
      <ResumeProvider>
        <Router>
          <Toaster position="top-right" />
          <Routes>
            {/* PUBLIC ROUTES */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Landing />} />
            </Route>

            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

            {/* PROTECTED ROUTES */}
            {/* Upload uses MainLayout but is protected */}
            <Route element={<MainLayout />}>
              <Route path="/upload" element={<ProtectedRoute><Upload /></ProtectedRoute>} />
            </Route>

            {/* Dashboard uses DashboardLayout and is protected */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/job-matcher" element={<ProtectedRoute><JobMatcher /></ProtectedRoute>} />
              <Route path="/job-match" element={<ProtectedRoute><JobMatcher /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/dashboard/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
              <Route path="/dashboard/analysis" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            </Route>
          </Routes>
        </Router>
      </ResumeProvider>
    </AuthProvider>
  )
}

export default App
