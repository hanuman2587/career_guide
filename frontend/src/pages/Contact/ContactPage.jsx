import { Mail, MapPin, MessageSquare, User } from 'lucide-react'
import { useState } from 'react'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import Footer from '../../components/common/Footer'
import InputField from '../../components/forms/InputField'
import Navbar from '../../components/layout/Navbar'
import api from '../../services/api'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (apiError) setApiError('')
  }

  const validate = () => {
    const next = {}
    if (form.fullName.trim().length < 2) next.fullName = 'Full name must be at least 2 characters.'
    if (!EMAIL_REGEX.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (form.subject.trim().length < 3) next.subject = 'Subject must be at least 3 characters.'
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    setApiError('')
    setSuccessMsg('')

    try {
      const response = await api.post('/contact', {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      })
      setSuccessMsg(response.data?.message || 'Message sent successfully.')
      setForm({ fullName: '', email: '', subject: '', message: '' })
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          'Unable to submit your message right now. Please try again later.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F2F7FF] dark:bg-[#081023]">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#1D63ED] dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
              Contact Us
            </span>
            <h1 className="font-display text-3xl font-extrabold text-[#0F1F40] dark:text-white">
              We&apos;re Here to Help
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Have questions about courses, college data updates, or your student account? Send us
              a message and we will store it for review.
            </p>
            <div className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#1D63ED] dark:text-blue-400" />
                <span>support@studycareerguide.edu</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#1D63ED] dark:text-blue-400" />
                <span>Hyderabad, Telangana, India</span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-7">
            {apiError && <ErrorMessage message={apiError} className="mb-5" />}
            {successMsg && <SuccessMessage message={successMsg} className="mb-5" />}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <InputField
                id="contact-fullname"
                name="fullName"
                placeholder="Full Name"
                icon={User}
                value={form.fullName}
                onChange={handleChange}
                error={errors.fullName}
                required
              />
              <InputField
                id="contact-email"
                name="email"
                type="email"
                placeholder="Email Address"
                icon={Mail}
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                required
              />
              <InputField
                id="contact-subject"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                error={errors.subject}
                required
              />
              <div>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Write your message (at least 10 characters)..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  className={`w-full rounded-lg border bg-slate-50/50 p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 ${
                    errors.message
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-slate-200 focus:border-[#1D63ED] focus:ring-blue-500/20 dark:border-slate-700'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                )}
              </div>
              <Button type="submit" fullWidth loading={submitting}>
                <MessageSquare className="h-4 w-4" />
                {submitting ? 'Sending Message...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ContactPage
