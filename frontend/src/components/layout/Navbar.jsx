import { GraduationCap, Menu, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { closeMobileMenu, toggleMobileMenu } from '../../redux/uiSlice'
import ThemeToggle from '../common/ThemeToggle'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  { label: 'Colleges', to: '/colleges' },
  { label: 'Contact', to: '/contact' },
]

/**
 * Responsive top navigation bar supporting Light & Dark themes and auth shortcuts.
 */
function Navbar() {
  const dispatch = useDispatch()
  const { pathname } = useLocation()
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen)
  const { token, user } = useSelector((state) => state.auth)

  const isAuthPage = ['/login', '/register', '/forgot-password', '/reset-password'].includes(pathname)
  const visibleLinks = isAuthPage
    ? NAV_LINKS.filter((item) => ['Home', 'About', 'Contact'].includes(item.label))
    : NAV_LINKS

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? 'font-semibold text-[#1D63ED] dark:text-blue-400'
        : 'text-slate-600 hover:text-[#1D63ED] dark:text-slate-300 dark:hover:text-blue-400'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link
          to="/"
          onClick={() => dispatch(closeMobileMenu())}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#102042] text-white shadow-sm">
            <GraduationCap className="h-5 w-5 text-blue-300" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0F1F40] dark:text-white">
            Study <span className="text-[#1D63ED] dark:text-blue-400">Career Guide</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {visibleLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          {token && user ? (
            <Link
              to="/student/dashboard"
              className="rounded-lg bg-[#1D63ED] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-[#1552CC]"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-lg bg-[#1D63ED] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-[#1552CC]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {visibleLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => dispatch(closeMobileMenu())}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex gap-2.5 border-t border-slate-100 pt-3 dark:border-slate-800">
              {token && user ? (
                <Link
                  to="/student/dashboard"
                  onClick={() => dispatch(closeMobileMenu())}
                  className="flex-1 rounded-lg bg-[#1D63ED] py-2 text-center text-sm font-semibold text-white"
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="flex-1 rounded-lg bg-[#1D63ED] py-2 text-center text-sm font-semibold text-white"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => dispatch(closeMobileMenu())}
                    className="flex-1 rounded-lg border border-slate-200 bg-white py-2 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
