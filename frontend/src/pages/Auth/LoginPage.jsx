import { AlertCircle, Lock, Mail } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { LoginIllustration } from '../../components/common/AuthIllustrations'
import Button from '../../components/common/Button'
import GoogleSignInButton from '../../components/common/GoogleSignInButton'
import InputField from '../../components/forms/InputField'
import AuthLayout from '../../components/layout/AuthLayout'
import { clearAuthError, googleLoginUser, loginUser } from '../../redux/authSlice'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Screen 1 — Login Page replicating the exact two-column layout from the reference image.
 */
function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, user, token } = useSelector((state) => state.auth)

  const [form, setForm] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [googleNotice, setGoogleNotice] = useState('')

  const handleGoogleCredential = useCallback(
    async (credential) => {
      setGoogleNotice('')
      const resultAction = await dispatch(googleLoginUser(credential))
      if (googleLoginUser.fulfilled.match(resultAction)) {
        const authenticatedUser = resultAction.payload.user
        navigate(
          authenticatedUser?.onboardingCompleted ? '/student/dashboard' : '/student/onboarding',
          { replace: true },
        )
      }
    },
    [dispatch, navigate],
  )

  useEffect(() => {
    if (token && user) {
      navigate(user.onboardingCompleted ? '/student/dashboard' : '/student/onboarding', {
        replace: true,
      })
    }
  }, [token, user, navigate])

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (error) {
      dispatch(clearAuthError())
    }
  }

  const validate = () => {
    const errors = {}
    if (!form.email.trim()) {
      errors.email = 'Email address is required.'
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }

    if (!form.password) {
      errors.password = 'Password is required.'
    } else if (form.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.'
    }
    return errors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const resultAction = await dispatch(
      loginUser({
        email: form.email.trim(),
        password: form.password,
        rememberMe: form.rememberMe,
      }),
    )

    if (loginUser.fulfilled.match(resultAction)) {
      const authenticatedUser = resultAction.payload.data.user
      navigate(
        authenticatedUser?.role === 'admin' ? '/admin/dashboard' : '/student/dashboard',
        { replace: true },
      )
    }
  }

  return (
    <AuthLayout
      illustration={<LoginIllustration />}
      heading="Plan Your Future with Confidence"
      subheading="Explore courses, colleges and career options with AI guidance."
    >
      <h2 className="font-display text-center text-2xl font-bold text-[#0F1F40] dark:text-white">
        Login to Your Account
      </h2>

      {(error || googleNotice) && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
          <span>{error || googleNotice}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate autoComplete="off" className="mt-6 space-y-4">
        <InputField
          id="login-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="Enter your email"
          icon={Mail}
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          autoComplete="off"
          required
        />

        <InputField
          id="login-password"
          name="password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          icon={Lock}
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
          autoComplete="new-password"
          required
        />

        <div className="flex items-center justify-between pt-0.5 text-xs sm:text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-slate-600 select-none">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-[#1D63ED] focus:ring-blue-500"
            />
            <span>Remember Me</span>
          </label>

          <Link
            to="/forgot-password"
            className="font-medium text-[#1D63ED] transition hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" fullWidth loading={loading} className="mt-2 py-3 text-sm">
          {loading ? 'Logging in...' : 'Login'}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">OR</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleSignInButton
        onCredential={handleGoogleCredential}
        onError={(msg) => setGoogleNotice(msg)}
        disabled={loading}
      />

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-semibold text-[#1D63ED] hover:underline">
          Register
        </Link>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
