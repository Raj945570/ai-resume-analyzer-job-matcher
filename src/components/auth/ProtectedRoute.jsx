import { Navigate } from "react-router-dom"

export function ProtectedRoute({ children }) {
  // Check if user exists in localStorage
  const user = localStorage.getItem("user")

  // If NOT logged in: Redirect to /login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // If logged in: Allow access to page
  return children
}
