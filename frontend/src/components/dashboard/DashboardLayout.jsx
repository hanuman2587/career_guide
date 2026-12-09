import { GraduationCap, Menu } from 'lucide-react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logoutUser } from '../../redux/authSlice'
import { clearStudentState } from '../../redux/studentSlice'
import ConfirmDialog from '../common/ConfirmDialog'
import Sidebar from '../common/Sidebar'

/**
 * Reusable dashboard shell with fixed dark-navy sidebar and mobile drawer.
 */
function DashboardLayout({ children }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const handleConfirmLogout = async () => {
    setLoggingOut(true)
    await dispatch(logoutUser())
    dispatch(clearStudentState())
    setLoggingOut(false)
    setLogoutDialogOpen(false)
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F7FC] dark:bg-[#081023]">
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:h-screen lg:w-60 lg:overflow-hidden">
        <Sidebar onLogoutClick={() => setLogoutDialogOpen(true)} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw]">
            <Sidebar
              isMobile
              onCloseMobile={() => setMobileOpen(false)}
              onLogoutClick={() => {
                setMobileOpen(false)
                setLogoutDialogOpen(true)
              }}
            />
          </aside>
        </div>
      )}

      <div className="flex h-screen min-h-0 min-w-0 flex-1 flex-col overflow-y-auto scroll-smooth lg:pl-60">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
          <Link
            to="/student/dashboard"
            className="flex items-center gap-2 font-display font-bold text-[#0F1F40] dark:text-white"
          >
            <GraduationCap className="h-5 w-5 text-[#1D63ED]" />
            <span>Study Career Guide</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open sidebar"
            className="rounded-lg border border-slate-200 p-2 text-slate-700"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <main className="flex-1 p-5 sm:p-7 lg:p-8">{children}</main>
      </div>

      <ConfirmDialog
        open={logoutDialogOpen}
        title="Logout of Study Career Guide?"
        message="You will be signed out of your current session and returned to the login page."
        confirmLabel="Yes, Logout"
        cancelLabel="Stay Logged In"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutDialogOpen(false)}
        loading={loggingOut}
      />
    </div>
  )
}

export default DashboardLayout
