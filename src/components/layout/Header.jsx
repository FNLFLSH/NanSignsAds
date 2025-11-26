import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Header = () => {
  const navigate = useNavigate()
  const { user, isAdmin, logout } = useAuth()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-black">Nansigns</h1>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-black transition-colors font-medium"
            >
              Home
            </Link>
            {user && (
              <>
                <Link 
                  to="/customer" 
                  className="text-gray-700 hover:text-accent-blue-600 transition-colors font-medium"
                >
                  Customer Portal
                </Link>
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className="text-gray-700 hover:text-accent-green-600 transition-colors font-medium"
                  >
                    Admin Portal
                  </Link>
                )}
              </>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <Link 
                  to="/auth/login" 
                  className="btn btn-outline text-sm"
                >
                  Login
                </Link>
                <Link 
                  to="/auth/signup" 
                  className="btn btn-primary text-sm"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 hidden sm:inline">
                  {user.name || user.email}
                </span>
                <button 
                  onClick={() => {
                    logout()
                    navigate('/')
                  }}
                  className="btn btn-outline text-sm"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

