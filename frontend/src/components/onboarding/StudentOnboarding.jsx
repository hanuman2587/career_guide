import { Check, ChevronLeft, ChevronRight, Globe, MapPin, Navigation, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { updateAuthenticatedUser } from '../../redux/authSlice'
import { setOnboardingPreview } from '../../redux/studentSlice'
import { studentService } from '../../services/studentService'
import { LANGUAGE_OPTIONS } from '../../utils/educationCatalog'
import { ErrorMessage, InfoMessage, SuccessMessage } from '../common/AlertMessage'
import Button from '../common/Button'
import Dropdown from '../common/Dropdown'
import PageLoader from '../common/PageLoader'
import InputField from '../forms/InputField'
import CourseSelection from './CourseSelection'
import EducationLevel from './EducationLevel'
import InterestSelection from './InterestSelection'
import StreamSelection from './StreamSelection'

const STEPS = [
  { id: 1, title: 'Personal & Name' },
  { id: 2, title: 'Education Level' },
  { id: 3, title: 'Location' },
  { id: 4, title: 'Interests & Goals' },
]

function splitFullName(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return { firstName: '', middleName: '', lastName: '' }
  if (parts.length === 1) return { firstName: parts[0], middleName: '', lastName: '' }
  if (parts.length === 2) return { firstName: parts[0], middleName: '', lastName: parts[1] }
  return {
    firstName: parts[0],
    middleName: parts.slice(1, -1).join(' '),
    lastName: parts[parts.length - 1],
  }
}

/**
 * Multi-step Student Onboarding & Education Details wizard backed by the student profile API.
 */
function StudentOnboarding() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const initialName = splitFullName(user?.fullName || '')

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    firstName: initialName.firstName,
    middleName: initialName.middleName,
    lastName: initialName.lastName,
    educationLevel: '',
    currentCourse: '',
    stream: '',
    country: 'India',
    state: '',
    district: '',
    city: '',
    preferredLocation: '',
    interests: [],
    careerGoals: '',
    preferredLanguage: 'English',
  })

  const [errors, setErrors] = useState({})
  const [profileLoading, setProfileLoading] = useState(true)
  const [profileError, setProfileError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState('')
  const [missingBackendApi, setMissingBackendApi] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')
  const [locationNotice, setLocationNotice] = useState('')

  useEffect(() => {
    let active = true
    const fallbackName = splitFullName(user?.fullName || '')
    studentService
      .getProfile()
      .then(({ profile }) => {
        if (!active || !profile) return

        const personal = profile.personal || {}
        const education = profile.education || {}
        const preferences = profile.preferences || {}
        setForm({
          firstName: personal.firstName || fallbackName.firstName,
          middleName: personal.middleName || fallbackName.middleName,
          lastName: personal.lastName || fallbackName.lastName,
          educationLevel: education.currentQualification || '',
          currentCourse: education.currentCourse || '',
          stream: education.stream || '',
          country: personal.country || 'India',
          state: personal.state || '',
          district: personal.district || '',
          city: personal.city || '',
          preferredLocation: preferences.preferredLocation || '',
          interests: profile.interests || [],
          careerGoals: preferences.careerGoals || '',
          preferredLanguage: personal.preferredLanguage || 'English',
        })
      })
      .catch((error) => {
        if (!active) return
        setProfileError(
          error.response?.data?.message ||
            (error.code === 'ERR_NETWORK'
              ? 'Unable to load your saved profile. Check that the backend API is running, then try again.'
              : 'Unable to load your saved profile. Please retry or continue by entering your details.'),
        )
      })
      .finally(() => {
        if (active) setProfileLoading(false)
      })

    return () => {
      active = false
    }
  }, [user?.fullName, user?.id])

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSelectLevel = (level) => {
    setForm((prev) => ({
      ...prev,
      educationLevel: level,
      currentCourse: '',
      stream: '',
    }))
    setErrors((prev) => ({ ...prev, educationLevel: '', currentCourse: '', stream: '' }))
  }

  const handleToggleInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest)
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== interest)
          : [...prev.interests, interest],
      }
    })
    if (errors.interests) {
      setErrors((prev) => ({ ...prev, interests: '' }))
    }
  }

  const handleRequestBrowserLocation = () => {
    if (!navigator.geolocation) {
      setLocationNotice('Browser geolocation is not supported on this device. Please enter location manually.')
      return
    }
    const confirmed = window.confirm(
      'Allow Study Career Guide to read your approximate coordinates to help fill your location?',
    )
    if (!confirmed) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocationNotice(
          `Coordinates captured (${position.coords.latitude.toFixed(3)}, ${position.coords.longitude.toFixed(3)}). Please confirm your state, district, and city below.`,
        )
      },
      () => {
        setLocationNotice('Location permission declined or unavailable. Please enter your state, district, and city manually.')
      },
    )
  }

  const validateStep = (targetStep) => {
    const nextErrors = {}
    if (targetStep === 1) {
      if (!form.firstName.trim()) nextErrors.firstName = 'First name is required.'
      if (!form.lastName.trim()) nextErrors.lastName = 'Last name is required.'
    }
    if (targetStep === 2) {
      if (!form.educationLevel) nextErrors.educationLevel = 'Please select your education level.'
      if (!form.currentCourse) nextErrors.currentCourse = 'Please select your current class or course.'
      if (!form.stream) nextErrors.stream = 'Please select your stream or specialization.'
    }
    if (targetStep === 3) {
      if (!form.country.trim()) nextErrors.country = 'Country is required.'
      if (!form.state.trim()) nextErrors.state = 'State is required.'
      if (!form.district.trim()) nextErrors.district = 'District is required.'
      if (!form.city.trim()) nextErrors.city = 'City is required.'
      if (!form.preferredLocation.trim()) {
        nextErrors.preferredLocation = 'Preferred study location is required.'
      }
    }
    if (targetStep === 4) {
      if (form.interests.length === 0) {
        nextErrors.interests = 'Please select at least one interest.'
      }
      if (!form.careerGoals.trim()) {
        nextErrors.careerGoals = 'Please describe your career goals.'
      }
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(4, prev + 1))
    }
  }

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep(4)) return

    setSubmitting(true)
    setApiError('')
    setMissingBackendApi(false)
    setSuccessMsg('')

    try {
      const saved = await studentService.saveOnboarding(form)
      dispatch(setOnboardingPreview(form))
      if (saved.user) dispatch(updateAuthenticatedUser(saved.user))
      setSuccessMsg('Your education profile was saved successfully. Redirecting to your personalized dashboard...')
      setTimeout(() => navigate('/student/dashboard', { replace: true }), 900)
    } catch (error) {
      const status = error.response?.status
      if (status === 404 || status === 501) {
        setMissingBackendApi(true)
        setApiError(
          'Missing Backend API: PUT /api/students/onboarding is not implemented yet in backend/routes/studentRoutes.js (server returned 404). MongoDB save could not be completed yet.',
        )
      } else {
        setApiError(
          error.response?.data?.message ||
            'Unable to save onboarding details right now. Please verify the backend server.',
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handlePreviewDashboard = () => {
    dispatch(setOnboardingPreview(form))
    navigate('/student/dashboard')
  }

  if (profileLoading) {
    return <PageLoader label="Loading your saved education profile..." />
  }

  return (
    <div className="mx-auto max-w-4xl">
      {/* Stepper Header */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D63ED]">
              Step {step} of {STEPS.length}
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#0F1F40]">
              Student Onboarding &amp; Education Details
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Tell us about your current education and location to personalize your entire portal.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {STEPS.map((item) => {
            const completed = step > item.id
            const active = step === item.id
            return (
              <div
                key={item.id}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#1D63ED] bg-blue-50 text-[#1D63ED]'
                    : completed
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    active
                      ? 'bg-[#1D63ED] text-white'
                      : completed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {completed ? <Check className="h-3 w-3" /> : item.id}
                </span>
                <span className="truncate">{item.title}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
      >
        {profileError && <ErrorMessage message={profileError} className="mb-5" />}
        {apiError && <ErrorMessage message={apiError} className="mb-5" />}
        {successMsg && <SuccessMessage message={successMsg} className="mb-5" />}

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F1F40]">Personal Name</h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Enter your full name as it appears on your academic records.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="firstName" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  First Name <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="firstName"
                  name="firstName"
                  placeholder="First Name"
                  icon={User}
                  value={form.firstName}
                  onChange={handleFieldChange}
                  error={errors.firstName}
                  required
                />
              </div>

              <div>
                <label htmlFor="middleName" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Middle Name (Optional)
                </label>
                <InputField
                  id="middleName"
                  name="middleName"
                  placeholder="Middle Name"
                  icon={User}
                  value={form.middleName}
                  onChange={handleFieldChange}
                />
              </div>

              <div>
                <label htmlFor="lastName" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="lastName"
                  name="lastName"
                  placeholder="Last Name"
                  icon={User}
                  value={form.lastName}
                  onChange={handleFieldChange}
                  error={errors.lastName}
                  required
                />
              </div>
            </div>

            <div className="max-w-xs">
              <Dropdown
                id="preferredLanguage"
                name="preferredLanguage"
                label="Preferred Language (Optional)"
                value={form.preferredLanguage}
                onChange={handleFieldChange}
                options={LANGUAGE_OPTIONS}
                placeholder="Select preferred language"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <EducationLevel
              selectedLevel={form.educationLevel}
              onSelect={handleSelectLevel}
              error={errors.educationLevel}
            />

            <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <CourseSelection
                educationLevel={form.educationLevel}
                value={form.currentCourse}
                onChange={handleFieldChange}
                error={errors.currentCourse}
              />
              <StreamSelection
                educationLevel={form.educationLevel}
                value={form.stream}
                onChange={handleFieldChange}
                error={errors.stream}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F1F40]">
                  Location &amp; Study Preferences
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Used to recommend nearby colleges, junior colleges, and local institutions.
                </p>
              </div>
              <Button variant="soft" onClick={handleRequestBrowserLocation}>
                <Navigation className="h-4 w-4" />
                Use Browser Location
              </Button>
            </div>

            {locationNotice && <InfoMessage message={locationNotice} />}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="country" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Country <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="country"
                  name="country"
                  placeholder="e.g., India"
                  icon={Globe}
                  value={form.country}
                  onChange={handleFieldChange}
                  error={errors.country}
                  required
                />
              </div>

              <div>
                <label htmlFor="state" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  State <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="state"
                  name="state"
                  placeholder="e.g., Telangana"
                  icon={MapPin}
                  value={form.state}
                  onChange={handleFieldChange}
                  error={errors.state}
                  required
                />
              </div>

              <div>
                <label htmlFor="district" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  District <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="district"
                  name="district"
                  placeholder="e.g., Suryapet"
                  icon={MapPin}
                  value={form.district}
                  onChange={handleFieldChange}
                  error={errors.district}
                  required
                />
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-xs font-semibold text-slate-700">
                  City / Town <span className="text-red-500">*</span>
                </label>
                <InputField
                  id="city"
                  name="city"
                  placeholder="e.g., Suryapet"
                  icon={MapPin}
                  value={form.city}
                  onChange={handleFieldChange}
                  error={errors.city}
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="preferredLocation"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Preferred Study Location <span className="text-red-500">*</span>
              </label>
              <InputField
                id="preferredLocation"
                name="preferredLocation"
                placeholder="e.g., Hyderabad, Suryapet, or Any Major City in Telangana"
                icon={MapPin}
                value={form.preferredLocation}
                onChange={handleFieldChange}
                error={errors.preferredLocation}
                required
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <InterestSelection
            selectedInterests={form.interests}
            onToggleInterest={handleToggleInterest}
            careerGoals={form.careerGoals}
            onCareerGoalsChange={handleFieldChange}
            interestsError={errors.interests}
            goalsError={errors.careerGoals}
          />
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <div>
            {step > 1 && (
              <Button variant="secondary" onClick={handleBack}>
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {missingBackendApi && (
              <Button variant="soft" onClick={handlePreviewDashboard}>
                Preview Personalized Dashboard UI
              </Button>
            )}

            {step < 4 ? (
              <Button variant="primary" onClick={handleNext}>
                Next Step
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" variant="primary" loading={submitting}>
                {submitting ? 'Saving Profile...' : 'Save & Continue'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default StudentOnboarding
