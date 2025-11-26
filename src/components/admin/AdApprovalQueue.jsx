import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { formatCurrency, formatDate } from '../../utils/helpers'
import { AD_STATUS } from '../../utils/constants'

const AdApprovalQueue = () => {
  const { pendingAds, approveAd, rejectAd, updateAd } = useApp()
  const [selectedAd, setSelectedAd] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const handleApprove = (adId) => {
    approveAd(adId)
    setShowModal(false)
    setSelectedAd(null)
  }

  const handleReject = (adId) => {
    rejectAd(adId)
    setShowModal(false)
    setSelectedAd(null)
  }

  const handleEdit = (ad) => {
    setSelectedAd(ad)
    setShowModal(true)
  }

  const handleSaveEdit = () => {
    if (selectedAd) {
      updateAd(selectedAd.id, {
        dailyBudget: selectedAd.dailyBudget,
        duration: selectedAd.duration,
        locations: selectedAd.locations,
      })
      setShowModal(false)
      setSelectedAd(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ad Approval Queue</h2>
          <p className="text-gray-600 mt-1">
            {pendingAds.length} ad{pendingAds.length !== 1 ? 's' : ''} pending review
          </p>
        </div>
      </div>

      {pendingAds.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No ads pending approval</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pendingAds.map((ad) => (
            <div key={ad.id} className="card">
              {ad.image && (
                <img
                  src={ad.image}
                  alt="Ad preview"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Customer</p>
                  <p className="font-medium">{ad.customerName}</p>
                  <p className="text-sm text-gray-500">{ad.customerEmail}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-600">Locations</p>
                    <p className="font-medium">{ad.locations?.length || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Duration</p>
                    <p className="font-medium">{ad.duration} days</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Daily Budget</p>
                    <p className="font-medium">{formatCurrency(ad.dailyBudget)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Total</p>
                    <p className="font-medium text-primary-600">{formatCurrency(ad.total)}</p>
                  </div>
                </div>

                <div className="text-xs text-gray-500">
                  Submitted: {formatDate(ad.createdAt)}
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => handleEdit(ad)}
                    className="flex-1 btn btn-outline text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleReject(ad.id)}
                    className="flex-1 btn btn-secondary text-sm"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApprove(ad.id)}
                    className="flex-1 btn btn-primary text-sm"
                  >
                    Approve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {showModal && selectedAd && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Edit Ad</h3>
                <button
                  onClick={() => {
                    setShowModal(false)
                    setSelectedAd(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              {selectedAd.image && (
                <img
                  src={selectedAd.image}
                  alt="Ad"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Daily Budget
                  </label>
                  <input
                    type="number"
                    className="input"
                    value={selectedAd.dailyBudget}
                    onChange={(e) =>
                      setSelectedAd({ ...selectedAd, dailyBudget: Number(e.target.value) })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration (days)
                  </label>
                  <input
                    type="number"
                    className="input"
                    value={selectedAd.duration}
                    onChange={(e) =>
                      setSelectedAd({ ...selectedAd, duration: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowModal(false)
                    setSelectedAd(null)
                  }}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button onClick={handleSaveEdit} className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdApprovalQueue

