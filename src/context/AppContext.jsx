import { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [ads, setAds] = useState([])
  const [locations, setLocations] = useState([
    { id: 1, name: 'Downtown Plaza', address: '123 Main St', price: 299, isPremium: false },
    { id: 2, name: 'Shopping Mall', address: '456 Oak Ave', price: 399, isPremium: true },
    { id: 3, name: 'Airport Terminal', address: '789 Airport Rd', price: 599, isPremium: true },
    { id: 4, name: 'Sports Arena', address: '321 Stadium Blvd', price: 799, isPremium: true },
    { id: 5, name: 'University Campus', address: '555 College Dr', price: 199, isPremium: false },
    { id: 6, name: 'Business District', address: '777 Commerce St', price: 449, isPremium: true },
  ])
  const [customers, setCustomers] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@example.com', 
      phone: '555-0101', 
      adsPurchased: 3,
      totalSpent: 1200,
      joinDate: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@example.com', 
      phone: '555-0102', 
      adsPurchased: 1,
      totalSpent: 399,
      joinDate: '2024-02-20'
    },
    { 
      id: 3, 
      name: 'Bob Johnson', 
      email: 'bob@example.com', 
      phone: '555-0103', 
      adsPurchased: 5,
      totalSpent: 2500,
      joinDate: '2024-01-05'
    },
  ])
  const [pendingAds, setPendingAds] = useState([])

  const addAd = (ad) => {
    const newAd = {
      ...ad,
      id: Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setAds([...ads, newAd])
    setPendingAds([...pendingAds, newAd])
    return newAd
  }

  const approveAd = (adId) => {
    setAds(ads.map(ad => 
      ad.id === adId ? { ...ad, status: 'approved' } : ad
    ))
    setPendingAds(pendingAds.filter(ad => ad.id !== adId))
  }

  const rejectAd = (adId) => {
    setAds(ads.map(ad => 
      ad.id === adId ? { ...ad, status: 'rejected' } : ad
    ))
    setPendingAds(pendingAds.filter(ad => ad.id !== adId))
  }

  const updateAd = (adId, updates) => {
    setAds(ads.map(ad => 
      ad.id === adId ? { ...ad, ...updates } : ad
    ))
  }

  const addCustomer = (customer) => {
    const newCustomer = {
      ...customer,
      id: Date.now(),
      adsPurchased: 0,
      totalSpent: 0,
      joinDate: new Date().toISOString().split('T')[0],
    }
    setCustomers([...customers, newCustomer])
    return newCustomer
  }

  const updateCustomer = (customerId, updates) => {
    setCustomers(customers.map(customer =>
      customer.id === customerId ? { ...customer, ...updates } : customer
    ))
  }

  return (
    <AppContext.Provider
      value={{
        ads,
        setAds,
        addAd,
        approveAd,
        rejectAd,
        updateAd,
        locations,
        setLocations,
        customers,
        setCustomers,
        addCustomer,
        updateCustomer,
        pendingAds,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

