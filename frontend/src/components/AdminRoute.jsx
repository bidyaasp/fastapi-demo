import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function AdminRoute() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />
  if ((user.role || '').toLowerCase() !== 'admin') return <Navigate to="/" replace state={{ from: location }} />
  return <Outlet />
}
