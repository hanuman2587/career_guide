import { AlertCircle, Lock, Mail, User } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { RegisterIllustration } from '../../components/common/AuthIllustrations'
import Button from '../../components/common/Button'
import GoogleSignInButton from '../../components/common/GoogleSignInButton'
import InputField from '../../components/forms/InputField'
import AuthLayout from '../../components/layout/AuthLayout'
import { clearAuthError, googleLoginUser, registerUser } from '../../redux/authSlice'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getPasswordStrength(password) {
  if (!password) return { label: '', score: 0, color: 'bg-slate-200' }
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1
  if (/[A-Z]/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return { label: 'Weak', score: 1, color: 'bg-red-500' }
  if (score === 2) return { label: 'Medium', score: 2, color: 'bg-amber-500' }
  return { label: 'Strong', score: 3, color: 'bg-emerald-500' }
}

/**
 * Screen 2 — Registration Page replicating the exact two-column layout from the reference image.
 */
function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, user, token } = useSelector((state) => state.auth)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [googleNotice, setGoogleNotice] = useState('')

  const handleGoogleCredential = useCallback(
    async (credential) => {
      setGoogleNotice('')
      const resultAction = await dispatch(googleLoginUser(credential))
      if (googleLoginUser.fulfilled.match(resultAction)) {
        navigate('/student/dashboard', { replace: true })
      }
    },
    [dispatch, navigate],
  )

  useEffect(() => {
    if (token && user) {
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard', {
        replace: true,
      })
    }
  }, [token, user, navigate])

  useEffect(() => {
    return () => {
      dispatch(clearAuthError())
    }
  }, [dispatch])

  const strength = getPasswordStrength(form.password)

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
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters.'
    }
    if (!form.email.trim()) {
      errors.email = 'Email address is required.'
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.'
    }
    if (!form.password || form.password.length < 8) {
      errors.password = 'Password must be at least 8 characters.'
    } else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      errors.password = 'Include both letters and numbers.'
    }
    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Passwords do not match.'
    }
    if (!form.agreedToTerms) {
      errors.agreedToTerms = 'Please agree to the Terms & Conditions.'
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
      registerUser({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        agreedToTerms: form.agreedToTerms,
      }),
    )

    if (registerUser.fulfilled.match(resultAction)) {
      navigate('/student/dashboard', { replace: true })
    }
  }

  return (
    <AuthLayout
      illustration={<RegisterIllustration />}
      heading="Join Us!"
      subheading="Get personalized career guidance"
    >
      <h2 className="font-display text-center text-2xl font-bold text-[#0F1F40] dark:text-white">
        Create Your Account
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

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3.5">
        <InputField
          id="register-full-name"
          name="fullName"
          type="text"
          label="Full Name"
          placeholder="Full Name"
          icon={User}
          value={form.fullName}
          onChange={handleChange}
          error={fieldErrors.fullName}
          autoComplete="name"
          required
        />

        <InputField
          id="register-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="Email Address"
          icon={Mail}
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
          autoComplete="email"
          required
        />

        <div>
          <InputField
            id="register-password"
            name="password"
            type="password"
            label="Password"
            placeholder="Password"
            icon={Lock}
            value={form.password}
            onChange={handleChange}
            error={fieldErrors.password}
            autoComplete="new-password"
            required
          />
          {form.password && (
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {[1, 2, 3].map((level) => (
                  <span
                    key={level}
                    className={`h-1 flex-1 rounded-full ${
                      strength.score >= level ? strength.color : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-slate-500">{strength.label}</span>
            </div>
          )}
        </div>

        <InputField
          id="register-confirm-password"
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          placeholder="Confirm Password"
          icon={Lock}
          value={form.confirmPassword}
          onChange={handleChange}
          error={fieldErrors.confirmPassword}
          autoComplete="new-password"
          required
        />

        <div>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600 select-none sm:text-sm">
            <input
              type="checkbox"
              name="agreedToTerms"
              checked={form.agreedToTerms}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-[#1D63ED] focus:ring-blue-500"
            />
            <span>
              I agree to{' '}
              <span className="font-medium text-[#1D63ED]">Terms &amp; Conditions</span>
            </span>
          </label>
          {fieldErrors.agreedToTerms && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.agreedToTerms}</p>
          )}
        </div>

        <Button type="submit" fullWidth loading={loading} className="mt-1 py-3 text-sm">
          {loading ? 'Creating Account...' : 'Register'}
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

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#1D63ED] hover:underline">
          Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default RegisterPage
