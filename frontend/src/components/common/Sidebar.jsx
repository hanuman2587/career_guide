import {
  Bookmark,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ClipboardList,
  Compass,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  User,
  X,
} from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const STUDENT_SIDEBAR_ITEMS = [
  { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
  { label: 'Onboarding', to: '/student/onboarding', icon: GraduationCap },
  { label: 'Explore Education', to: '/student/education', icon: Compass },
  { label: 'Courses', to: '/student/courses', icon: BookOpen },
  { label: 'Study Resources', to: '/student/resources', icon: FileText },
  { label: 'Colleges', to: '/student/colleges', icon: Building2 },
  { label: 'Compare Colleges', to: '/student/compare', icon: Compass },
  { label: 'Careers', to: '/student/careers', icon: Briefcase },
  { label: 'Entrance Exams', to: '/student/exams', icon: GraduationCap },
  { label: 'AI Assistant', to: '/student/ai-assistant', icon: Bot },
  { label: 'Saved Items', to: '/student/saved', icon: Bookmark },
  { label: 'Applications', to: '/student/applications', icon: ClipboardList },
  { label: 'Profile', to: '/student/profile', icon: User },
  { label: 'Settings', to: '/student/settings', icon: Settings },
]

/**
 * Reusable dark-navy sidebar replicating Screens 3–9 of the reference design.
 */
function Sidebar({ onCloseMobile, onLogoutClick, isMobile = false }) {
  return (
    <div className="relative flex h-full flex-col bg-[#102042] text-white">
      {isMobile && (
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="absolute top-3.5 right-3 rounded-lg p-1 text-slate-300 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <Link
        to="/student/dashboard"
        onClick={onCloseMobile}
        className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
          <GraduationCap className="h-5 w-5 text-blue-300" />
        </span>
        <div className="leading-tight">
          <span className="block font-display text-sm font-bold text-white">Study Career</span>
          <span className="block font-display text-xs font-semibold text-blue-300">Guide</span>
        </div>
      </Link>

      <nav aria-label="Student sidebar" className="flex-1 space-y-0.5 overflow-hidden px-3 py-2">
        {STUDENT_SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#1D63ED] text-white shadow-sm shadow-blue-900/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={onLogoutClick}
          className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
