export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const calculateAdTotal = (dailyBudget, duration, selectedLocations) => {
  const locationTotal = selectedLocations.reduce((sum, loc) => sum + loc.price, 0)
  const durationTotal = dailyBudget * duration
  return locationTotal + durationTotal
}

export const validateImage = (file) => {
  if (!file) return { valid: false, error: 'No file selected' }
  
  if (!['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Please upload JPEG, PNG, or WebP images.' }
  }
  
  if (file.size > 10 * 1024 * 1024) {
    return { valid: false, error: 'File size exceeds 10MB limit.' }
  }
  
  return { valid: true, error: null }
}

export const validateDiscountCode = (code) => {
  // Mock validation - in real app, this would check against backend
  const validCodes = {
    'WELCOME10': 0.1,
    'SAVE20': 0.2,
    'SUMMER25': 0.25,
  }
  
  const discount = validCodes[code.toUpperCase()]
  return discount ? { valid: true, discount } : { valid: false, discount: 0 }
}

