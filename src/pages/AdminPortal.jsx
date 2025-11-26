import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AdminDashboard from '../components/admin/AdminDashboard'

const AdminPortal = () => {
  const { user, isAdmin } = useAuth()

  if (!user || !isAdmin) {
    return <Navigate to="/auth/login" replace />
  }

  return <AdminDashboard />
}

export default AdminPortal

