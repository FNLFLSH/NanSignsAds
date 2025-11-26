import { useState } from 'react'

const SquareCheckout = ({ amount, onSuccess, onError }) => {
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    zipCode: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.cardNumber || !formData.expiryDate || !formData.cvv) {
      setError('Please fill in all card information')
      return
    }

    setProcessing(true)
    setError(null)

    // Mock payment processing - in real app, this would call Square API
    setTimeout(() => {
      setProcessing(false)
      // Simulate successful payment
      onSuccess({
        paymentMethod: 'square',
        amount,
        transactionId: `sq_${Date.now()}`,
      })
    }, 2000)
  }

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(' ')
    } else {
      return v
    }
  }

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Payment Details</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Number
            </label>
            <input
              type="text"
              className="input"
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              value={formData.cardNumber}
              onChange={(e) =>
                setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date
              </label>
              <input
                type="text"
                className="input"
                placeholder="MM/YY"
                maxLength={5}
                value={formData.expiryDate}
                onChange={(e) =>
                  setFormData({ ...formData, expiryDate: formatExpiryDate(e.target.value) })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CVV
              </label>
              <input
                type="text"
                className="input"
                placeholder="123"
                maxLength={4}
                value={formData.cvv}
                onChange={(e) =>
                  setFormData({ ...formData, cvv: e.target.value.replace(/[^0-9]/g, '') })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ZIP Code
            </label>
            <input
              type="text"
              className="input"
              placeholder="12345"
              maxLength={10}
              value={formData.zipCode}
              onChange={(e) =>
                setFormData({ ...formData, zipCode: e.target.value })
              }
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mt-4">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={processing}
          className="w-full btn btn-primary mt-6"
        >
          {processing ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center">
        Secure payment powered by Square
      </p>
    </form>
  )
}

export default SquareCheckout

