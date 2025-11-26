import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import CustomerDashboard from '../components/customer/CustomerDashboard'
import AdPurchaseFlow from '../components/customer/AdPurchaseFlow'

const CustomerPortal = () => {
  const { user } = useAuth()

  return (
    <Routes>
      <Route
        path="dashboard"
        element={user ? <CustomerDashboard /> : <Navigate to="/auth/login" replace />}
      />
      <Route
        path="purchase"
        element={<AdPurchaseFlow />}
      />
      <Route path="*" element={<Navigate to="/customer/dashboard" replace />} />
    </Routes>
  )
}

export default CustomerPortal

