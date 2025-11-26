import { useState } from 'react'

const ReachSlider = ({ 
  label, 
  value, 
  onChange, 
  min = 1000, 
  max = 1000000, 
  step = 1000,
  showEstimate = true 
}) => {
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`
    }
    return num.toString()
  }

  const estimatedLocations = Math.ceil(value / 5000) // Rough estimate: 5000 impressions per location per week

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        <span className="text-lg font-bold text-accent-blue-600">
          {formatNumber(value)}
        </span>
      </div>
      
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent-blue-600"
      />
      
      <div className="flex justify-between text-xs text-gray-500">
        <span>{formatNumber(min)}</span>
        <span>{formatNumber(max)}</span>
      </div>

      {showEstimate && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mt-2">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Estimated reach:</span> Approximately{' '}
            <span className="font-semibold text-accent-blue-600">{estimatedLocations}</span> locations
            {estimatedLocations > 0 && (
              <span className="text-gray-500">
                {' '}(~{formatNumber(estimatedLocations * 5000)} impressions/week)
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  )
}

export default ReachSlider

