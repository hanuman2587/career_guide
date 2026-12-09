import { Bell, Bot, Globe, HelpCircle, LogOut, Palette, Shield, User, Compass } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import PageHeader from '../../components/common/PageHeader'
import ThemeToggle from '../../components/common/ThemeToggle'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import api from '../../services/api'
import { logoutUser } from '../../redux/authSlice'

function SettingsPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const [fullName, setFullName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState('')
  const [educationLevel, setEducationLevel] = useState('Intermediate')
  const [stream, setStream] = useState('MPC')
  const [preferredLocation, setPreferredLocation] = useState('Hyderabad, Telangana')
  const [careerGoals, setCareerGoals] = useState('')
  const [language, setLanguage] = useState('English')
  const [aiLanguage, setAiLanguage] = useState('English')
  const [aiPersonalization, setAiPersonalization] = useState(true)
  const [notifications, setNotifications] = useState({
    courseUpdates: true,
    collegeUpdates: true,
    applicationAlerts: true,
    careerRecommendations: true,
    announcements: true,
  })
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/students/settings')
      .then(({ data }) => {
        if (data.user?.fullName) setFullName(data.user.fullName)
        if (data.education?.currentQualification) setEducationLevel(data.education.currentQualification)
        if (data.education?.stream) setStream(data.education.stream)
        if (data.preferences?.preferredLocation) setPreferredLocation(data.preferences.preferredLocation)
        if (data.preferences?.careerGoals) setCareerGoals(data.preferences.careerGoals)
        if (data.settings?.language) setLanguage(data.settings.language)
        if (data.settings?.aiPreferences?.responseLanguage) setAiLanguage(data.settings.aiPreferences.responseLanguage)
        if (typeof data.settings?.aiPreferences?.personalizedContext === 'boolean') {
          setAiPersonalization(data.settings.aiPreferences.personalizedContext)
        }
        if (data.settings?.notifications) {
          setNotifications((prev) => ({ ...prev, ...data.settings.notifications }))
        }
      })
      .catch(() => {})
  }, [])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    try {
      await api.put('/students/settings', {
        fullName,
        phone,
        education: { currentQualification: educationLevel, stream },
        preferences: { preferredLocation, careerGoals },
        settings: {
          notifications,
          language,
          aiPreferences: {
            responseLanguage: aiLanguage,
            personalizedContext: aiPersonalization,
            saveHistory: true,
          },
        },
      })
      setNotice('Your settings and preferences have been saved.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save settings.')
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/login')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Settings"
          subtitle="Student dashboard — Manage your account, preferences, notifications, and AI assistant."
        />

        {notice && <SuccessMessage message={notice} />}
        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-2">
          {/* 1. Account Settings */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
              <User className="h-4 w-4 text-[#1D63ED]" />
              Account Settings
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Email Address</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800/60"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </section>

          {/* 2. Career & Education Preferences */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
              <Compass className="h-4 w-4 text-[#1D63ED]" />
              Career &amp; Education Preferences
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Education Level</label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="10th Standard">10th Standard</option>
                  <option value="Intermediate">Intermediate (11th / 12th)</option>
                  <option value="B.Tech">B.Tech / Engineering</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Stream</label>
                <select
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="MPC">MPC</option>
                  <option value="BiPC">BiPC</option>
                  <option value="CSE">CSE / IT</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Preferred Location</label>
              <input
                type="text"
                value={preferredLocation}
                onChange={(e) => setPreferredLocation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Career Goal</label>
              <input
                type="text"
                value={careerGoals}
                onChange={(e) => setCareerGoals(e.target.value)}
                placeholder="e.g., Full Stack Developer, AI Engineer"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </section>

          {/* 3. Notifications */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
              <Bell className="h-4 w-4 text-[#1D63ED]" />
              Notifications
            </h2>
            {Object.entries({
              courseUpdates: 'Course updates & new roadmaps',
              collegeUpdates: 'College admissions & counselling alerts',
              applicationAlerts: 'Application status notifications',
              careerRecommendations: 'Personalized career recommendations',
              announcements: 'Platform announcements',
            }).map(([key, label]) => (
              <label key={key} className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(notifications[key])}
                  onChange={(e) => setNotifications((prev) => ({ ...prev, [key]: e.target.checked }))}
                  className="h-4 w-4 accent-[#1D63ED]"
                />
              </label>
            ))}
          </section>

          {/* 4. Appearance, Language & AI Preferences */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
              <Palette className="h-4 w-4 text-[#1D63ED]" />
              Appearance, Language &amp; AI Assistant
            </h2>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Theme Mode (Light / Dark)</span>
              <ThemeToggle />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Globe className="h-3.5 w-3.5" /> Interface Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="English">English</option>
                  <option value="Telugu">Telugu</option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Bot className="h-3.5 w-3.5" /> AI Response Language
                </label>
                <select
                  value={aiLanguage}
                  onChange={(e) => setAiLanguage(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="English">English</option>
                  <option value="Telugu">Telugu</option>
                </select>
              </div>
            </div>
            <label className="flex items-center justify-between text-sm text-slate-700 dark:text-slate-300">
              <span>Use my education profile for personalized AI answers</span>
              <input
                type="checkbox"
                checked={aiPersonalization}
                onChange={(e) => setAiPersonalization(e.target.checked)}
                className="h-4 w-4 accent-[#1D63ED]"
              />
            </label>
          </section>

          <div className="lg:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <Link to="/forgot-password" className="inline-flex items-center gap-1 font-semibold text-[#1D63ED] hover:underline">
                <Shield className="h-3.5 w-3.5" /> Change Password
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-1 font-semibold text-[#1D63ED] hover:underline">
                <HelpCircle className="h-3.5 w-3.5" /> Help &amp; Support
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-rose-600 hover:underline"
              >
                <LogOut className="h-3.5 w-3.5" /> Logout
              </button>
            </div>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save All Settings'}
            </Button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default SettingsPage
