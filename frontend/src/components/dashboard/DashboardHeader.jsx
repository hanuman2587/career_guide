import { Bell, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'

/**
 * Top bar inside the Student Dashboard matching Screen 3 of the reference blueprint.
 */
function DashboardHeader({ firstName = 'Student', avatarUrl }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white sm:text-3xl">
          Hello, {firstName}!
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Let&apos;s explore your future together.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#1D63ED]" />
        </button>

        <Link
          to="/student/profile"
          className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pr-3 pl-1.5 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={firstName}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D63ED] text-xs font-bold text-white">
              {firstName.charAt(0).toUpperCase()}
            </span>
          )}
          <span className="text-sm font-semibold text-[#0F1F40] dark:text-white">{firstName}</span>
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </Link>
      </div>
    </div>
  )
}

export default DashboardHeader
