import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { AD_STATUS } from '../../utils/constants'

const CustomerDashboard = () => {
  const location = useLocation()
  const { ads } = useApp()
  const { user } = useAuth()
  const [message, setMessage] = useState(location.state?.message || null)

  const userAds = ads.filter(ad => 
    ad.customerEmail === user?.email || ad.customerId === user?.id
  )

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      active: 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800',
    }
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status] || styles.pending}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    )
  }

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [message])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {user?.name || user?.email}!</p>
          </div>
          <Link
            to="/customer/purchase"
            className="btn btn-primary mt-4 sm:mt-0"
          >
            Create New Ad
          </Link>
        </div>
      </div>

      {message && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Total Ads</div>
          <div className="text-3xl font-bold text-gray-900">{userAds.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Active Ads</div>
          <div className="text-3xl font-bold text-accent-blue-600">
            {userAds.filter(ad => ad.status === AD_STATUS.ACTIVE).length}
          </div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Pending Review</div>
          <div className="text-3xl font-bold text-yellow-600">
            {userAds.filter(ad => ad.status === AD_STATUS.PENDING).length}
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-6">Your Ads</h2>
        
        {userAds.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">You haven't created any ads yet.</p>
            <Link to="/customer/purchase" className="btn btn-primary">
              Create Your First Ad
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ad</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Locations</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {userAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      {ad.image && (
                        <img
                          src={ad.image}
                          alt="Ad"
                          className="w-20 h-12 object-cover rounded"
                        />
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      {ad.locations?.length || 0} location{ad.locations?.length !== 1 ? 's' : ''}
                    </td>
                    <td className="px-4 py-4 text-sm">
                      {ad.duration} day{ad.duration !== 1 ? 's' : ''}
                    </td>
                    <td className="px-4 py-4 text-sm font-medium">
                      {formatCurrency(ad.total)}
                    </td>
                    <td className="px-4 py-4">
                      {getStatusBadge(ad.status)}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500">
                      {formatDate(ad.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerDashboard

