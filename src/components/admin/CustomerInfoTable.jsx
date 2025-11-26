import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { formatCurrency, formatDate } from '../../utils/helpers'

const CustomerInfoTable = () => {
  const { customers, updateCustomer } = useApp()
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})

  const handleEdit = (customer) => {
    setEditingId(customer.id)
    setEditForm({ ...customer })
  }

  const handleSave = () => {
    updateCustomer(editingId, editForm)
    setEditingId(null)
    setEditForm({})
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm({})
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Customer Information</h2>
        <p className="text-gray-600 mt-1">
          Manage customer accounts and view purchase history
        </p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ads Purchased</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Join Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50">
                {editingId === customer.id ? (
                  <>
                    <td className="px-4 py-4">
                      <input
                        type="text"
                        className="input text-sm"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input
                        type="email"
                        className="input text-sm"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input
                        type="tel"
                        className="input text-sm"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      />
                    </td>
                    <td className="px-4 py-4 text-sm">{customer.adsPurchased}</td>
                    <td className="px-4 py-4 text-sm">{formatCurrency(customer.totalSpent)}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{formatDate(customer.joinDate)}</td>
                    <td className="px-4 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={handleSave}
                          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="text-gray-600 hover:text-gray-700 text-sm font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-4 text-sm font-medium">{customer.name}</td>
                    <td className="px-4 py-4 text-sm">{customer.email}</td>
                    <td className="px-4 py-4 text-sm">{customer.phone || '-'}</td>
                    <td className="px-4 py-4 text-sm">{customer.adsPurchased}</td>
                    <td className="px-4 py-4 text-sm font-medium">{formatCurrency(customer.totalSpent)}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{formatDate(customer.joinDate)}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => handleEdit(customer)}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        Edit
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {customers.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No customers found
          </div>
        )}
      </div>
    </div>
  )
}

export default CustomerInfoTable

