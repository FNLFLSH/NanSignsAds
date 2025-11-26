import { useState } from 'react'

const AdTypeSelector = ({ adType, onAdTypeChange }) => {
  const types = [
    {
      id: 'physical',
      name: 'Physical Locations',
      description: 'Display your ad on digital signage screens at physical locations',
    },
    {
      id: 'online',
      name: 'Online Presence',
      description: 'Run your ad on Facebook, Instagram, and TikTok',
    },
    {
      id: 'both',
      name: 'Physical + Online',
      description: 'Bridge the gap - reach customers both in-store and online',
    },
  ]

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Choose Your Ad Type
        </label>
        <p className="text-xs text-gray-500 mb-4">
          Select how you want to reach your audience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {types.map((type) => (
          <button
            key={type.id}
            type="button"
            onClick={() => onAdTypeChange(type.id)}
            className={`card text-left transition-all cursor-pointer ${
              adType === type.id
                ? 'ring-2 ring-accent-blue-500 bg-accent-blue-50'
                : 'hover:shadow-md'
            }`}
          >
            <h3 className="font-semibold text-gray-900 mb-2">{type.name}</h3>
            <p className="text-sm text-gray-600">{type.description}</p>
            {adType === type.id && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="text-xs font-medium text-accent-blue-600">Selected</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

export default AdTypeSelector

