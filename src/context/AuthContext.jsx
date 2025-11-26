import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isGuest, setIsGuest] = useState(false)

  useEffect(() => {
    // Check for stored auth state
    const storedUser = localStorage.getItem('user')
    const storedIsAdmin = localStorage.getItem('isAdmin')
    const storedIsGuest = localStorage.getItem('isGuest')
    
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedIsAdmin === 'true') {
      setIsAdmin(true)
    }
    if (storedIsGuest === 'true') {
      setIsGuest(true)
    }
  }, [])

  const login = (userData, admin = false) => {
    setUser(userData)
    setIsAdmin(admin)
    setIsGuest(false)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('isAdmin', admin.toString())
    localStorage.setItem('isGuest', 'false')
  }

  const guestCheckout = (guestData) => {
    setUser(guestData)
    setIsAdmin(false)
    setIsGuest(true)
    localStorage.setItem('user', JSON.stringify(guestData))
    localStorage.setItem('isAdmin', 'false')
    localStorage.setItem('isGuest', 'true')
  }

  const logout = () => {
    setUser(null)
    setIsAdmin(false)
    setIsGuest(false)
    localStorage.removeItem('user')
    localStorage.removeItem('isAdmin')
    localStorage.removeItem('isGuest')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        isGuest,
        login,
        guestCheckout,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

