import { Link } from 'react-router-dom'
import { LogOut, User, Moon, Sun } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion'

const DashboardNavbar = () => {
  const { profile, signOut } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    window.location.href = '/'
  }

  return (
    <nav className="fixed w-full z-40 backdrop-blur-lg bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg"></div>
            <span className="text-xl font-bold gradient-text">Dashboard</span>
          </Link>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg backdrop-blur-lg bg-white/10 hover:bg-white/20 transition"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* View Portfolio Link */}
            {profile?.username && (
              <Link
                to={`/portfolio/${profile.username}`}
                target="_blank"
                className="hidden sm:block text-sm text-gray-300 hover:text-white transition"
              >
                View Portfolio →
              </Link>
            )}

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 glass-card px-4 py-2 hover:bg-white/20 transition"
              >
                {profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.full_name}
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                )}
                <span className="hidden sm:block">{profile?.full_name || 'User'}</span>
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 glass-card"
                  >
                    <Link
                      to="/settings"
                      className="block px-4 py-3 hover:bg-white/10 rounded-t-xl transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      <User className="w-4 h-4 inline mr-2" />
                      Settings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-3 hover:bg-white/10 rounded-b-xl transition text-red-400"
                    >
                      <LogOut className="w-4 h-4 inline mr-2" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default DashboardNavbar