import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Bookmark } from 'lucide-react'
import { useBookmarkStore } from '../store/bookmarkStore'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const bookmarks = useBookmarkStore((state) => state.getBookmarks())

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/universities', label: 'Universities' },
    { path: '/fees', label: 'Fees' },
    { path: '/papers', label: 'Papers' },
    { path: '/admissions', label: 'Admissions' },
    { path: '/bookmarks', label: 'Bookmarks' }
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 font-bold text-2xl hover:text-blue-100 transition">
            <span>🎓</span>
            <span>Uni Analyzer98</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive(link.path)
                    ? 'bg-white bg-opacity-20'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {bookmarks.length > 0 && (
              <div className="ml-2 px-3 py-2 bg-yellow-400 text-gray-800 rounded-md font-bold flex items-center gap-1">
                <Bookmark size={16} />
                {bookmarks.length}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-white bg-opacity-20'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
