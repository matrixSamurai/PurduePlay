import { Link, useLocation } from 'react-router-dom'
import { Home, Search, User, Heart } from 'lucide-react'
import { useUser } from '../context/UserContext'
import PurdueLogo from './PurdueLogo'

export default function Navbar() {
  const location = useLocation()
  const { currentUser } = useUser()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/discover', icon: Search, label: 'Discover' },
    { path: '/matches', icon: Heart, label: 'Matches' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  return (
    <nav className="bg-purdue-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <Link to="/" className="flex items-center space-x-1.5 sm:space-x-3 hover:opacity-80 transition-opacity">
            <PurdueLogo size={20} className="w-5 h-5 sm:w-9 sm:h-9 hover:scale-110 transition-transform flex-shrink-0" />
            <div className="flex items-center space-x-1 sm:space-x-2">
              <span className="text-base sm:text-xl md:text-2xl font-bold text-purdue-gold">Purdue</span>
              <span className="text-base sm:text-xl md:text-2xl font-bold">Play</span>
            </div>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-purdue-gold text-purdue-black font-semibold'
                      : 'hover:bg-purdue-steel'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          <div className="flex items-center space-x-2">
            <span className="hidden sm:inline text-sm text-purdue-dust">
              {currentUser?.name || 'Guest'}
            </span>
            <div className="w-8 h-8 bg-purdue-gold rounded-full flex items-center justify-center text-purdue-black font-bold">
              {currentUser?.avatar || '👤'}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-purdue-steel">
        <div className="flex justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center space-y-1 px-4 py-2 rounded-md transition-colors ${
                  isActive ? 'text-purdue-gold' : 'text-gray-300'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

