import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { fetchCurrentUser } from '../redux/authSlice'

/**
 * Guards authenticated routes by verifying both Redux token state and backend session validity.
 * Directs first-time students with incomplete onboarding to /student/onboarding.
 */
function ProtectedRoute({ allowedRoles }) {
  const dispatch = useDispatch()
  const location = useLocation()
  const { token, user } = useSelector((state) => state.auth)
  const { onboardingDraft } = useSelector((state) => state.student)

  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser())
    }
  }, [dispatch, token])

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (
    user.role === 'student' &&
    !user.onboardingCompleted &&
    !onboardingDraft &&
    location.pathname !== '/student/onboarding'
  ) {
    return <Navigate to="/student/onboarding" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
