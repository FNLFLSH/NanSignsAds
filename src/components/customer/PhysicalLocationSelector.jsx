import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import ReachSlider from './ReachSlider'

const PhysicalLocationSelector = ({ 
  selectedLocations, 
  onSelectionChange,
  weeklyReach,
  onWeeklyReachChange 
}) => {
  const { locations } = useApp()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLocations = locations.filter(loc =>
    loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loc.address.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleLocation = (location) => {
    const isSelected = selectedLocations.some(loc => loc.id === location.id)
    if (isSelected) {
      onSelectionChange(selectedLocations.filter(loc => loc.id !== location.id))
    } else {
      onSelectionChange([...selectedLocations, location])
    }
  }

  // Calculate estimated weekly reach based on selected locations
  const estimatedWeeklyReach = selectedLocations.length * 5000 // 5000 impressions per location per week

  return (
    <div className="space-y-6">
      {/* Reach Slider */}
      <div className="card">
        <ReachSlider
          label="Target Weekly Reach"
          value={weeklyReach}
          onChange={onWeeklyReachChange}
          min={5000}
          max={500000}
          step={5000}
          showEstimate={true}
        />
      </div>

      {/* Location Selection */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Physical Locations
          </label>
          <p className="text-xs text-gray-500 mb-4">
            Choose locations where your ad will be displayed. Weekly rates apply.
          </p>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search locations..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {filteredLocations.map((location) => {
            const isSelected = selectedLocations.some(loc => loc.id === location.id)
            return (
              <div
                key={location.id}
                onClick={() => toggleLocation(location)}
                className={`card cursor-pointer transition-all ${
                  isSelected
                    ? 'ring-2 ring-accent-blue-500 bg-accent-blue-50'
                    : 'hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{location.name}</h3>
                      {location.isPremium && (
                        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded">
                          Premium
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{location.address}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Weekly rate • ~5K impressions/week
                    </p>
                  </div>
                  <div
                    className={`ml-4 flex-shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected
                        ? 'bg-accent-blue-600 border-accent-blue-600'
                        : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg
                        className="h-4 w-4 text-white"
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
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {selectedLocations.length > 0 && (
          <div className="bg-accent-blue-50 border border-accent-blue-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                {selectedLocations.length} location{selectedLocations.length !== 1 ? 's' : ''} selected
              </span>
              <span className="text-sm text-gray-600">
                Estimated: ~{estimatedWeeklyReach.toLocaleString()} impressions/week
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PhysicalLocationSelector

