import { Link, useLocation } from 'react-router-dom'
import { Home, Dumbbell, TrendingUp, User } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-red-900/50 shadow-lg shadow-red-900/20 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="text-4xl">💪</div>
            <span className="text-2xl font-heading font-bold text-gradient-animated">FitForge</span>
          </Link>
          
          <div className="flex gap-2">
            <Link
              to="/dashboard"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/dashboard')
                  ? 'bg-red-600 text-white font-semibold shadow-lg shadow-red-600/50'
                  : 'hover:bg-red-900/30 text-gray-300 hover:text-red-400'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            
            <Link
              to="/workout-plans"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/workout-plans')
                  ? 'bg-red-600 text-white font-semibold shadow-lg shadow-red-600/50'
                  : 'hover:bg-red-900/30 text-gray-300 hover:text-red-400'
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <span className="hidden sm:inline">My Plans</span>
            </Link>
            
            <Link
              to="/profile"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/profile')
                  ? 'bg-red-600 text-white font-semibold shadow-lg shadow-red-600/50'
                  : 'hover:bg-red-900/30 text-gray-300 hover:text-red-400'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
