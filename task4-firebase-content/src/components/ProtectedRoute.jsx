/**
 * ProtectedRoute.jsx
 * Wraps routes that require authentication and/or admin role.
 * Props:
 *  - requireAuth  (bool) – must be logged in
 *  - requireAdmin (bool) – must have role === 'admin'
 */
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, isAdmin, loading } = useAuth()

  // Show blank while auth resolves (avoids flash of redirect)
  if (loading) {
    return (
      <div className="auth-loading">
        <span className="spinner" />
      </div>
    )
  }

  // Not logged in → go to login
  if (!user) return <Navigate to="/login" replace />

  // Logged in but not admin → go home
  if (requireAdmin && !isAdmin) return <Navigate to="/" replace />

  return children
}
