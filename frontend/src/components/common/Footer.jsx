import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Clean public footer supporting Light & Dark themes.
 */
function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:px-6 lg:px-10">
        <div className="flex items-center gap-2 font-display font-bold text-[#0F1F40] dark:text-white">
          <GraduationCap className="h-5 w-5 text-[#1D63ED] dark:text-blue-400" />
          <span>Study Career Guide</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          <Link to="/" className="hover:text-[#1D63ED] dark:hover:text-blue-400">
            Home
          </Link>
          <Link to="/about" className="hover:text-[#1D63ED] dark:hover:text-blue-400">
            About
          </Link>
          <Link to="/courses" className="hover:text-[#1D63ED] dark:hover:text-blue-400">
            Courses
          </Link>
          <Link to="/colleges" className="hover:text-[#1D63ED] dark:hover:text-blue-400">
            Colleges
          </Link>
          <Link to="/contact" className="hover:text-[#1D63ED] dark:hover:text-blue-400">
            Contact
          </Link>
        </nav>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          &copy; {CURRENT_YEAR} Study Career Guide. Educational guidance platform.
        </p>
      </div>
    </footer>
  )
}

export default Footer
