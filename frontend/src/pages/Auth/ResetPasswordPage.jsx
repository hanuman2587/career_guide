import { Lock } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import { LoginIllustration } from '../../components/common/AuthIllustrations'
import Button from '../../components/common/Button'
import InputField from '../../components/forms/InputField'
import AuthLayout from '../../components/layout/AuthLayout'
import { featureService } from '../../services/featureService'

function ResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const token = searchParams.get('token') || ''

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!token) {
      setError('Missing password reset token in URL.')
      return
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      setError('Password must be at least 8 characters with letters and numbers.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const data = await featureService.resetPassword({ token, password, confirmPassword })
      setSuccess(data.message)
      setTimeout(() => navigate('/login', { replace: true }), 1200)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reset password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      illustration={<LoginIllustration />}
      heading="Create New Password"
      subheading="Choose a strong new password with at least 8 characters, letters, and numbers."
    >
      <h2 className="font-display text-center text-2xl font-bold text-[#0F1F40] dark:text-white">
        Reset Password
      </h2>

      {error && <ErrorMessage message={error} className="mt-5" />}
      {success && <SuccessMessage message={success} className="mt-5" />}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <InputField
          id="reset-password"
          name="password"
          type="password"
          placeholder="New Password"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <InputField
          id="reset-confirm"
          name="confirmPassword"
          type="password"
          placeholder="Confirm New Password"
          icon={Lock}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <Button type="submit" fullWidth loading={loading}>
          {loading ? 'Updating Password...' : 'Update Password'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
        <Link to="/login" className="font-semibold text-[#1D63ED] hover:underline dark:text-blue-400">
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default ResetPasswordPage
