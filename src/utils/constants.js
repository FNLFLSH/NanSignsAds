export const AD_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  ACTIVE: 'active',
  COMPLETED: 'completed',
}

export const DURATION_OPTIONS = [
  { value: 1, label: '1 day', multiplier: 1 },
  { value: 3, label: '3 days', multiplier: 1 },
  { value: 7, label: '1 week', multiplier: 0.9 },
  { value: 14, label: '2 weeks', multiplier: 0.85 },
  { value: 30, label: '1 month', multiplier: 0.8 },
  { value: 60, label: '2 months', multiplier: 0.75 },
  { value: 90, label: '3 months', multiplier: 0.7 },
]

export const DAILY_BUDGET_OPTIONS = [
  { value: 25, label: '$25/day' },
  { value: 50, label: '$50/day' },
  { value: 100, label: '$100/day' },
  { value: 200, label: '$200/day' },
  { value: 500, label: '$500/day' },
  { value: 1000, label: '$1000/day' },
]

export const IMAGE_SPECS = {
  maxSize: 10 * 1024 * 1024, // 10MB
  acceptedTypes: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  recommendedAspectRatio: '16:9',
  recommendedDimensions: {
    width: 1920,
    height: 1080,
  },
}

