import { useState } from 'react'
import { DURATION_OPTIONS, DAILY_BUDGET_OPTIONS } from '../../utils/constants'
import { formatCurrency } from '../../utils/helpers'

const DurationSelector = ({ dailyBudget, duration, onDailyBudgetChange, onDurationChange, showDailyBudget = true }) => {
  const calculateTotal = () => {
    if (!dailyBudget || !duration) return 0
    const selectedDuration = DURATION_OPTIONS.find(d => d.value === duration)
    const multiplier = selectedDuration?.multiplier || 1
    return dailyBudget * duration * multiplier
  }

  return (
    <div className="space-y-6">
      {showDailyBudget && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Daily Budget
          </label>
          <p className="text-xs text-gray-500 mb-4">
            Set your daily advertising budget (similar to TikTok/Instagram ads)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DAILY_BUDGET_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onDailyBudgetChange(option.value)}
                className={`btn ${
                  dailyBudget === option.value
                    ? 'btn-primary'
                    : 'btn-outline'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Campaign Duration
        </label>
        <p className="text-xs text-gray-500 mb-4">
          How long should your ad run?
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {DURATION_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onDurationChange(option.value)}
              className={`btn ${
                duration === option.value
                  ? 'btn-primary'
                  : 'btn-outline'
              }`}
            >
              {option.label}
              {option.multiplier < 1 && (
                <span className="text-xs ml-1 opacity-75">
                  ({Math.round((1 - option.multiplier) * 100)}% off)
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {duration && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          {showDailyBudget && dailyBudget && (
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Daily Budget:</span>
              <span className="font-semibold">{formatCurrency(dailyBudget)}</span>
            </div>
          )}
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Duration:</span>
            <span className="font-semibold">{duration} day{duration !== 1 ? 's' : ''}</span>
          </div>
          {showDailyBudget && dailyBudget && (
            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Total Budget:</span>
                <span className="text-lg font-bold text-accent-blue-600">
                  {formatCurrency(calculateTotal())}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default DurationSelector

