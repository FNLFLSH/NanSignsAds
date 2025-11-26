import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'
import ImageUpload from './ImageUpload'
import AdTypeSelector from './AdTypeSelector'
import PhysicalLocationSelector from './PhysicalLocationSelector'
import OnlinePlatformSelector from './OnlinePlatformSelector'
import DurationSelector from './DurationSelector'
import ReachSlider from './ReachSlider'
import DiscountCodeInput from '../payment/DiscountCodeInput'
import StripeCheckout from '../payment/StripeCheckout'
import SquareCheckout from '../payment/SquareCheckout'
import { formatCurrency } from '../../utils/helpers'

const AdPurchaseFlow = () => {
  const navigate = useNavigate()
  const { addAd, addCustomer } = useApp()
  const { user, isGuest, guestCheckout } = useAuth()
  
  const [step, setStep] = useState(1)
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [adType, setAdType] = useState(null) // 'physical', 'online', 'both'
  
  // Physical location state
  const [selectedLocations, setSelectedLocations] = useState([])
  const [weeklyReach, setWeeklyReach] = useState(10000)
  
  // Online platform state
  const [selectedPlatforms, setSelectedPlatforms] = useState([])
  const [onlineReach, setOnlineReach] = useState(50000)
  const [onlineDuration, setOnlineDuration] = useState(null)
  
  // Budget and duration
  const [dailyBudget, setDailyBudget] = useState(null)
  const [duration, setDuration] = useState(null)
  
  const [discount, setDiscount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [showGuestCheckout, setShowGuestCheckout] = useState(false)

  // Calculate pricing
  const physicalWeeklyCost = selectedLocations.length * 299 // Weekly rate per location
  const onlineBaseCost = selectedPlatforms.length * 60 // Base cost per platform
  const onlineReachCost = (onlineReach / 1000) * 0.5 // $0.50 per 1K reach
  const onlineDurationCost = onlineDuration ? onlineDuration * 10 : 0 // $10 per day
  const onlineTotal = onlineBaseCost + onlineReachCost + onlineDurationCost
  
  const physicalDurationCost = duration && dailyBudget ? dailyBudget * duration : 0
  const physicalTotal = (physicalWeeklyCost * (duration ? Math.ceil(duration / 7) : 0)) + physicalDurationCost
  
  let subtotal = 0
  if (adType === 'physical') {
    subtotal = physicalTotal
  } else if (adType === 'online') {
    subtotal = onlineTotal
  } else if (adType === 'both') {
    subtotal = physicalTotal + onlineTotal
  }
  
  const discountAmount = subtotal * discount
  const total = subtotal - discountAmount

  const handleImageSelect = (file, preview) => {
    setImageFile(file)
    setImagePreview(preview)
  }

  const handleGuestCheckout = (guestData) => {
    guestCheckout(guestData)
    setShowGuestCheckout(false)
  }

  const handlePaymentSuccess = (paymentData) => {
    if (isGuest && user) {
      addCustomer({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
      })
    }

    const newAd = addAd({
      image: imagePreview,
      imageFile: imageFile?.name,
      adType,
      locations: selectedLocations,
      platforms: selectedPlatforms,
      weeklyReach,
      onlineReach,
      onlineDuration,
      dailyBudget,
      duration,
      total,
      discount,
      paymentMethod: paymentData.paymentMethod,
      transactionId: paymentData.transactionId,
      customerId: user?.id || Date.now(),
      customerName: user?.name || 'Guest',
      customerEmail: user?.email || 'guest@example.com',
    })

    navigate('/customer/dashboard', { 
      state: { 
        message: 'Ad submitted successfully! It will be reviewed by our team.',
        adId: newAd.id 
      } 
    })
  }

  const canProceedToStep2 = imageFile && imagePreview
  const canProceedToStep3 = adType !== null
  const canProceedToPayment = total > 0 && (
    (adType === 'physical' && selectedLocations.length >= 1 && duration && dailyBudget) ||
    (adType === 'online' && selectedPlatforms.length >= 1 && onlineDuration) ||
    (adType === 'both' && (
      (selectedLocations.length >= 1 && duration && dailyBudget) || 
      (selectedPlatforms.length >= 1 && onlineDuration)
    ))
  )

  const getStepLabel = (stepNum) => {
    if (stepNum === 1) return 'Upload Image'
    if (stepNum === 2) return 'Ad Type'
    if (stepNum === 3) {
      if (adType === 'physical') return 'Locations & Duration'
      if (adType === 'online') return 'Platforms & Duration'
      return 'Configure'
    }
    if (stepNum === 4) return 'Payment'
    return ''
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Ad</h1>
        <p className="text-gray-600">Follow the steps below to purchase your digital signage ad</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3, 4].map((stepNum) => (
            <div key={stepNum} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= stepNum
                      ? 'bg-black text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step > stepNum ? '✓' : stepNum}
                </div>
                <span className="text-xs mt-2 text-center text-gray-600">
                  {getStepLabel(stepNum)}
                </span>
              </div>
              {stepNum < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    step > stepNum ? 'bg-black' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Image Upload */}
      {step === 1 && (
        <div className="card">
          <ImageUpload
            onImageSelect={handleImageSelect}
            currentImage={imagePreview}
          />
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setStep(2)}
              disabled={!canProceedToStep2}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Choose Ad Type
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Ad Type Selection */}
      {step === 2 && (
        <div className="card">
          <AdTypeSelector
            adType={adType}
            onAdTypeChange={setAdType}
          />
          <div className="mt-6 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="btn btn-outline"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!canProceedToStep3}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Configure Ad
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Location/Platform Selection + Duration */}
      {step === 3 && (
        <div className="space-y-6">
          {adType === 'physical' && (
            <>
              <div className="card">
                <PhysicalLocationSelector
                  selectedLocations={selectedLocations}
                  onSelectionChange={setSelectedLocations}
                  weeklyReach={weeklyReach}
                  onWeeklyReachChange={setWeeklyReach}
                />
              </div>
              
              <div className="card">
                <DurationSelector
                  dailyBudget={dailyBudget}
                  duration={duration}
                  onDailyBudgetChange={setDailyBudget}
                  onDurationChange={setDuration}
                />
              </div>
            </>
          )}

          {adType === 'online' && (
            <div className="space-y-6">
              <div className="card">
                <OnlinePlatformSelector
                  selectedPlatforms={selectedPlatforms}
                  onSelectionChange={setSelectedPlatforms}
                />
              </div>
              
              {selectedPlatforms.length > 0 && (
                <div className="card space-y-6">
                  <ReachSlider
                    label="Target Reach"
                    value={onlineReach}
                    onChange={setOnlineReach}
                    min={10000}
                    max={1000000}
                    step={10000}
                    showEstimate={false}
                  />
                  
                  <DurationSelector
                    dailyBudget={null}
                    duration={onlineDuration}
                    onDailyBudgetChange={() => {}}
                    onDurationChange={setOnlineDuration}
                    showDailyBudget={false}
                  />
                </div>
              )}
            </div>
          )}

          {adType === 'both' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Physical Locations</h3>
                <PhysicalLocationSelector
                  selectedLocations={selectedLocations}
                  onSelectionChange={setSelectedLocations}
                  weeklyReach={weeklyReach}
                  onWeeklyReachChange={setWeeklyReach}
                />
              </div>

              {selectedLocations.length > 0 && (
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Physical Ad Duration</h3>
                  <DurationSelector
                    dailyBudget={dailyBudget}
                    duration={duration}
                    onDailyBudgetChange={setDailyBudget}
                    onDurationChange={setDuration}
                  />
                </div>
              )}

              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Online Platforms</h3>
                <OnlinePlatformSelector
                  selectedPlatforms={selectedPlatforms}
                  onSelectionChange={setSelectedPlatforms}
                />
              </div>
              
              {selectedPlatforms.length > 0 && (
                <div className="card space-y-6">
                  <ReachSlider
                    label="Target Online Reach"
                    value={onlineReach}
                    onChange={setOnlineReach}
                    min={10000}
                    max={1000000}
                    step={10000}
                    showEstimate={false}
                  />
                  
                  <DurationSelector
                    dailyBudget={null}
                    duration={onlineDuration}
                    onDailyBudgetChange={() => {}}
                    onDurationChange={setOnlineDuration}
                    showDailyBudget={false}
                  />
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="btn btn-outline"
            >
              Back
            </button>
            <button
              onClick={() => setStep(4)}
              disabled={!canProceedToPayment}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next: Payment
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Payment */}
      {step === 4 && (
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="card">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3">
              {imagePreview && (
                <div className="flex items-center space-x-4">
                  <img src={imagePreview} alt="Ad" className="w-20 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <p className="font-medium">Ad Image</p>
                    <p className="text-sm text-gray-500">{imageFile?.name}</p>
                  </div>
                </div>
              )}
              
              <div className="border-t pt-3 space-y-2">
                {(adType === 'physical' || adType === 'both') && selectedLocations.length > 0 && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span>Physical Locations ({selectedLocations.length} locations)</span>
                      <span>{formatCurrency(physicalWeeklyCost * (duration ? Math.ceil(duration / 7) : 0))}</span>
                    </div>
                    {duration && dailyBudget && (
                      <div className="flex justify-between text-sm">
                        <span>Duration ({duration} days @ {formatCurrency(dailyBudget)}/day)</span>
                        <span>{formatCurrency(physicalDurationCost)}</span>
                      </div>
                    )}
                  </>
                )}
                
                {(adType === 'online' || adType === 'both') && selectedPlatforms.length > 0 && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span>Online Platforms ({selectedPlatforms.length} platforms)</span>
                      <span>{formatCurrency(onlineBaseCost)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Online Reach ({onlineReach.toLocaleString()})</span>
                      <span>{formatCurrency(onlineReachCost)}</span>
                    </div>
                    {onlineDuration && (
                      <div className="flex justify-between text-sm">
                        <span>Online Duration ({onlineDuration} days)</span>
                        <span>{formatCurrency(onlineDurationCost)}</span>
                      </div>
                    )}
                  </>
                )}
                
                <div className="flex justify-between text-sm pt-2 border-t">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-accent-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-accent-blue-600">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Guest Checkout Option */}
          {!user && !showGuestCheckout && (
            <div className="card bg-accent-blue-50 border border-accent-blue-200">
              <p className="text-sm text-accent-blue-800 mb-4">
                Don't have an account? Continue as guest or{' '}
                <button
                  onClick={() => navigate('/auth/signup')}
                  className="font-medium underline"
                >
                  create an account
                </button>
              </p>
              <button
                onClick={() => setShowGuestCheckout(true)}
                className="btn btn-outline w-full"
              >
                Continue as Guest
              </button>
            </div>
          )}

          {showGuestCheckout && !user && (
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Guest Checkout</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    className="input"
                    placeholder="John Doe"
                    id="guest-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    id="guest-email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    className="input"
                    placeholder="(555) 123-4567"
                    id="guest-phone"
                  />
                </div>
                <button
                  onClick={() => {
                    const name = document.getElementById('guest-name').value
                    const email = document.getElementById('guest-email').value
                    const phone = document.getElementById('guest-phone').value
                    if (name && email) {
                      handleGuestCheckout({ name, email, phone })
                    }
                  }}
                  className="btn btn-primary w-full"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Discount Code */}
          <DiscountCodeInput onDiscountApplied={setDiscount} />

          {/* Payment Method Selection */}
          {!paymentMethod && (
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Select Payment Method</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => setPaymentMethod('stripe')}
                  className="card hover:border-accent-blue-500 hover:shadow-md transition-all cursor-pointer text-center"
                >
                  <p className="font-semibold">Stripe</p>
                  <p className="text-sm text-gray-500">Credit/Debit Card</p>
                </button>
                <button
                  onClick={() => setPaymentMethod('square')}
                  className="card hover:border-accent-blue-500 hover:shadow-md transition-all cursor-pointer text-center"
                >
                  <p className="font-semibold">Square</p>
                  <p className="text-sm text-gray-500">Credit/Debit Card</p>
                </button>
              </div>
            </div>
          )}

          {/* Payment Forms */}
          {paymentMethod === 'stripe' && (
            <div>
              <button
                onClick={() => setPaymentMethod(null)}
                className="text-sm text-accent-blue-600 hover:text-accent-blue-700 mb-4"
              >
                ← Change payment method
              </button>
              <StripeCheckout
                amount={total}
                onSuccess={handlePaymentSuccess}
                onError={(error) => console.error(error)}
              />
            </div>
          )}

          {paymentMethod === 'square' && (
            <div>
              <button
                onClick={() => setPaymentMethod(null)}
                className="text-sm text-accent-blue-600 hover:text-accent-blue-700 mb-4"
              >
                ← Change payment method
              </button>
              <SquareCheckout
                amount={total}
                onSuccess={handlePaymentSuccess}
                onError={(error) => console.error(error)}
              />
            </div>
          )}

          <div className="flex justify-start">
            <button
              onClick={() => setStep(3)}
              className="btn btn-outline"
            >
              Back
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdPurchaseFlow
