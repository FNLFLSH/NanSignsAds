import { useState } from 'react'

const OnlinePlatformSelector = ({ selectedPlatforms, onSelectionChange }) => {
  const platforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      basePrice: 50,
      description: 'Reach customers on Facebook',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      basePrice: 60,
      description: 'Engage with Instagram users',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      basePrice: 70,
      description: 'Connect with TikTok audience',
    },
  ]

  const packages = [
    {
      id: 'all-platforms',
      name: 'All Platforms',
      description: 'Facebook + Instagram + TikTok',
      platforms: ['facebook', 'instagram', 'tiktok'],
      discount: 0.15, // 15% discount
    },
    {
      id: 'social-duo',
      name: 'Social Duo',
      description: 'Facebook + Instagram',
      platforms: ['facebook', 'instagram'],
      discount: 0.10, // 10% discount
    },
  ]

  const togglePlatform = (platformId) => {
    const isSelected = selectedPlatforms.includes(platformId)
    if (isSelected) {
      onSelectionChange(selectedPlatforms.filter(id => id !== platformId))
    } else {
      onSelectionChange([...selectedPlatforms, platformId])
    }
  }

  const togglePackage = (pkg) => {
    const allSelected = pkg.platforms.every(id => selectedPlatforms.includes(id))
    if (allSelected) {
      // Remove all platforms in package
      onSelectionChange(selectedPlatforms.filter(id => !pkg.platforms.includes(id)))
    } else {
      // Add all platforms in package
      const newPlatforms = [...new Set([...selectedPlatforms, ...pkg.platforms])]
      onSelectionChange(newPlatforms)
    }
  }

  const isPackageSelected = (pkg) => {
    // A package is selected only if ALL its platforms are selected AND no other platforms outside the package are selected
    const allPlatformsInPackage = pkg.platforms.every(id => selectedPlatforms.includes(id))
    const onlyPlatformsInPackage = selectedPlatforms.every(id => pkg.platforms.includes(id))
    return allPlatformsInPackage && onlyPlatformsInPackage
  }

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Online Platforms
        </label>
        <p className="text-xs text-gray-500 mb-4">
          Choose individual platforms or select a package for better value
        </p>
      </div>

      {/* Packages */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Packages</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {packages.map((pkg) => (
            <button
              key={pkg.id}
              type="button"
              onClick={() => togglePackage(pkg)}
              className={`card text-left transition-all cursor-pointer ${
                isPackageSelected(pkg)
                  ? 'ring-2 ring-accent-green-500 bg-accent-green-50'
                  : 'hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">{pkg.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{pkg.description}</p>
                  {pkg.discount > 0 && (
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-accent-green-100 text-accent-green-800 rounded">
                      {Math.round(pkg.discount * 100)}% off
                    </span>
                  )}
                </div>
                <div
                  className={`ml-4 flex-shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                    isPackageSelected(pkg)
                      ? 'bg-accent-green-600 border-accent-green-600'
                      : 'border-gray-300'
                  }`}
                >
                  {isPackageSelected(pkg) && (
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
            </button>
          ))}
        </div>
      </div>

      {/* Individual Platforms */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Individual Platforms</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {platforms.map((platform) => {
            const isSelected = selectedPlatforms.includes(platform.id)
            return (
              <button
                key={platform.id}
                type="button"
                onClick={() => togglePlatform(platform.id)}
                className={`card text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'ring-2 ring-accent-blue-500 bg-accent-blue-50'
                    : 'hover:shadow-md'
                }`}
              >
                <h4 className="font-semibold text-gray-900 mb-1">{platform.name}</h4>
                <p className="text-xs text-gray-600 mb-3">{platform.description}</p>
                <div
                  className={`mx-auto h-6 w-6 rounded-full border-2 flex items-center justify-center ${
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
              </button>
            )
          })}
        </div>
      </div>

      {selectedPlatforms.length > 0 && (
        <div className="bg-accent-blue-50 border border-accent-blue-200 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">
              {selectedPlatforms.length} platform{selectedPlatforms.length !== 1 ? 's' : ''} selected
            </span>
            <span className="text-sm text-gray-600">
              {platforms
                .filter(p => selectedPlatforms.includes(p.id))
                .map(p => p.name)
                .join(', ')}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default OnlinePlatformSelector

