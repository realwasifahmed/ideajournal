import { useState, useRef, useEffect } from 'react'
import { Outlet, useNavigate, Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import { Lightbulb, LogOut, User, Settings, ChevronDown } from 'lucide-react'

function getInitials(name, email) {
  if (name) {
    return name.charAt(0).toUpperCase()
  }
  if (email) {
    return email.charAt(0).toUpperCase()
  }
  return 'U'
}

function Avatar({ src, name, email, size = 'md' }) {
  const sizeClasses = {
    sm: 'h-7 w-7 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-20 w-20 text-2xl',
  }

  if (src) {
    return (
      <img
        src={src}
        alt="Avatar"
        className={`${sizeClasses[size]} rounded-full object-cover`}
      />
    )
  }

  return (
    <div
      className={`${sizeClasses[size]} flex items-center justify-center rounded-full bg-brand font-medium text-white`}
    >
      {getInitials(name, email)}
    </div>
  )
}

export default function AppLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
              <Lightbulb className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight text-text-primary">
              Idea Journal
            </span>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* User dropdown */}
            <div className="relative" ref={dropdownRef} data-tour="user-menu">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-slate-100"
              >
                <Avatar
                  src={user?.avatar}
                  name={user?.name}
                  email={user?.email}
                  size="md"
                />
                <span className="hidden text-sm text-text-secondary sm:inline">
                  {user?.name || user?.email}
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-text-tertiary sm:block" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-48 rounded-md border border-border bg-surface py-1 shadow-lg">
                  <div className="border-b border-border px-3 py-2">
                    <p className="text-sm font-medium text-text-primary">
                      {user?.name || 'User'}
                    </p>
                    <p className="text-xs text-text-tertiary">{user?.email}</p>
                  </div>
                  <Link
                    to="/account"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-slate-50 hover:text-text-primary"
                  >
                    <Settings className="h-4 w-4" />
                    Account Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-slate-50 hover:text-danger"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
