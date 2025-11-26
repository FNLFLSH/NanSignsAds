import { useState } from 'react'
import { validateDiscountCode } from '../../utils/helpers'

const DiscountCodeInput = ({ onDiscountApplied }) => {
  const [code, setCode] = useState('')
  const [appliedCode, setAppliedCode] = useState(null)
  const [error, setError] = useState('')

  const handleApply = () => {
    if (!code.trim()) {
      setError('Please enter a discount code')
      return
    }

    const validation = validateDiscountCode(code)
    if (validation.valid) {
      setError('')
      setAppliedCode({ code: code.toUpperCase(), discount: validation.discount })
      onDiscountApplied(validation.discount)
    } else {
      setError('Invalid discount code')
    }
  }

  const handleRemove = () => {
    setCode('')
    setAppliedCode(null)
    setError('')
    onDiscountApplied(0)
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Discount Code (Optional)
      </label>
      
      {appliedCode ? (
        <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <svg
              className="h-5 w-5 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-sm font-medium text-green-800">
              {appliedCode.code} - {Math.round(appliedCode.discount * 100)}% off
            </span>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="text-sm text-green-600 hover:text-green-800 font-medium"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Enter code"
            className="input flex-1"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase())
              setError('')
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleApply()
              }
            }}
          />
          <button
            type="button"
            onClick={handleApply}
            className="btn btn-outline whitespace-nowrap"
          >
            Apply
          </button>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default DiscountCodeInput

