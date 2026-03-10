import { Link } from 'react-router-dom'
import { ShoppingCart, Store, LogIn, LogOut, User } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { state } = useCart()
  const { user, isAuthenticated, logout } = useAuth()
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-800">
          <Store className="h-8 w-8" />
          <span>E-Shop</span>
        </Link>
        <nav className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
          <Link to="/" className="text-gray-600 hover:text-gray-800">Home</Link>
          <Link to="/cart" className="relative text-gray-600 hover:text-gray-800">
            <ShoppingCart className="h-6 w-6" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1 text-gray-600">
                <User className="h-4 w-4" />
                <span>{user?.email}</span>
              </span>
              <button
                onClick={logout}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="flex items-center space-x-1 text-gray-600 hover:text-gray-800">
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
              <Link to="/register" className="text-gray-600 hover:text-gray-800">Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header