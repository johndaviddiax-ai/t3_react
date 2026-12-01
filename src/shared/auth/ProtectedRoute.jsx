import { Navigate } from 'react-router-dom'
import { useAuth } from './useAuth.jsx'
import { dashboardPath } from './paths.jsx'

// Solo deja pasar a usuarios con sesión y con el rol correcto.
export const ProtectedRoute = ({ role, children }) => {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={dashboardPath(user.role)} replace />
  return children
}
export default ProtectedRoute
