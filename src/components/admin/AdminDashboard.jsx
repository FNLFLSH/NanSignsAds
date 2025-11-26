import { useApp } from '../../context/AppContext'
import { formatCurrency } from '../../utils/helpers'
import { AD_STATUS } from '../../utils/constants'
import AdApprovalQueue from './AdApprovalQueue'
import CustomerInfoTable from './CustomerInfoTable'

const AdminDashboard = () => {
  const { ads, customers, pendingAds } = useApp()

  const totalRevenue = ads
    .filter(ad => ad.status === AD_STATUS.APPROVED || ad.status === AD_STATUS.ACTIVE)
    .reduce((sum, ad) => sum + (ad.total || 0), 0)

  const activeAds = ads.filter(ad => ad.status === AD_STATUS.ACTIVE).length
  const totalAds = ads.length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage ads, customers, and platform operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
          <div className="text-2xl font-bold text-accent-blue-600">{formatCurrency(totalRevenue)}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Total Ads</div>
          <div className="text-2xl font-bold text-gray-900">{totalAds}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Active Ads</div>
          <div className="text-2xl font-bold text-green-600">{activeAds}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-600 mb-1">Pending Review</div>
          <div className="text-2xl font-bold text-yellow-600">{pendingAds.length}</div>
        </div>
      </div>

      <div className="space-y-8">
        <AdApprovalQueue />
        <CustomerInfoTable />
      </div>
    </div>
  )
}

export default AdminDashboard

