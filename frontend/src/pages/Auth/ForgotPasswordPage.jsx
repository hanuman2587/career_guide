import { Mail } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import { LoginIllustration } from '../../components/common/AuthIllustrations'
import Button from '../../components/common/Button'
import InputField from '../../components/forms/InputField'
import AuthLayout from '../../components/layout/AuthLayout'
import { featureService } from '../../services/featureService'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [devResetLink, setDevResetLink] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setError('Please enter your registered email address.')
      return
    }
    setLoading(true)
    setError('')
    setSuccess('')
    setDevResetLink('')
    try {
      const data = await featureService.forgotPassword(email.trim())
      setSuccess(data.message)
      if (data.devResetLink) setDevResetLink(data.devResetLink)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to process password reset request.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      illustration={<LoginIllustration />}
      heading="Reset Your Password"
      subheading="Enter your registered email address to receive a secure password reset link."
    >
      <h2 className="font-display text-center text-2xl font-bold text-[#0F1F40] dark:text-white">
        Forgot Password
      </h2>

      {error && <ErrorMessage message={error} className="mt-5" />}
      {success && <SuccessMessage message={success} className="mt-5" />}

      {devResetLink && (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs text-[#0F1F40] dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200">
          <p className="font-semibold">Development Reset Link:</p>
          <Link to={devResetLink.replace(/^https?:\/\/[^/]+/, '')} className="mt-1 block break-all text-[#1D63ED] underline dark:text-blue-300">
            Open Reset Password Page
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <InputField
          id="forgot-email"
          name="email"
          type="email"
          placeholder="Registered Email Address"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" fullWidth loading={loading}>
          {loading ? 'Generating Link...' : 'Send Reset Link'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-[#1D63ED] hover:underline dark:text-blue-400">
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
