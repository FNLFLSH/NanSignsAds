import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Nansigns</h3>
            <p className="text-sm">
              Digital Signage Advertising Platform
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-accent-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/customer" className="hover:text-accent-blue-400 transition-colors">
                  Customer Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-accent-green-400 transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@nansigns.com</li>
              <li>Phone: (555) 123-4567</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 Nansigns. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

