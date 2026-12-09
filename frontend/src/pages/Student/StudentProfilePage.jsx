import { Camera, Edit3, Mail, MapPin, Phone, Trash2, Upload, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import Dropdown from '../../components/common/Dropdown'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import InputField from '../../components/forms/InputField'
import { updateAuthenticatedUser } from '../../redux/authSlice'
import { setPreviewEducationLevel } from '../../redux/studentSlice'
import { studentService } from '../../services/studentService'
import { EDUCATION_LEVELS, INTEREST_OPTIONS } from '../../utils/educationCatalog'

const BUDGET_OPTIONS = [
  'Under ₹50,000 / year',
  '₹50,000 – ₹1.5 Lakhs / year',
  '₹1.5 – ₹3 Lakhs / year',
  'Above ₹3 Lakhs / year',
]

function StudentProfilePage() {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    avatar: '',
    state: '',
    city: '',
    currentQualification: '',
    boardOrUniversity: '',
    collegeOrUniversity: '',
    stream: '',
    passingYear: '',
    percentage: '',
    interests: [],
    preferredState: '',
    preferredCity: '',
    budget: '',
    careerGoals: '',
  })
  const [completion, setCompletion] = useState(user?.profileCompletion || 40)

  useEffect(() => {
    let active = true
    studentService
      .getProfile()
      .then((data) => {
        if (!active) return
        const u = data.user || user || {}
        const p = data.profile || {}
        setCompletion(u.profileCompletion ?? 40)
        setForm({
          fullName: u.fullName || '',
          email: u.email || '',
          mobile: u.mobile || '',
          avatar: u.avatar || '',
          state: p.personal?.state || '',
          city: p.personal?.city || '',
          currentQualification: p.education?.currentQualification || '',
          boardOrUniversity: p.education?.boardOrUniversity || '',
          collegeOrUniversity: p.education?.collegeOrUniversity || '',
          stream: p.education?.stream || '',
          passingYear: p.education?.passingYear ? String(p.education.passingYear) : '',
          percentage:
            p.education?.percentage !== undefined && p.education?.percentage !== null
              ? String(p.education.percentage)
              : '',
          interests: p.interests || [],
          preferredState: p.preferences?.preferredState || '',
          preferredCity: p.preferences?.preferredCity || '',
          budget: p.preferences?.budget || '',
          careerGoals: p.preferences?.careerGoals || '',
        })
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load profile.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const toggleInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest)
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((item) => item !== interest)
          : [...prev.interests, interest],
      }
    })
  }

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please select a JPG, PNG, or WEBP image.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be 2 MB or smaller.')
      return
    }
    setError('')
    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleUploadPhoto = async () => {
    if (!selectedFile) return
    setUploadingPhoto(true)
    setError('')
    setSuccess('')
    try {
      const data = await studentService.uploadProfilePhoto(selectedFile)
      setForm((prev) => ({ ...prev, avatar: data.avatar }))
      if (data.user) dispatch(updateAuthenticatedUser(data.user))
      setSelectedFile(null)
      setPreviewUrl('')
      setSuccess('Profile photo updated successfully.')
    } catch (err) {
      setError(err.response?.data?.message || 'Photo upload failed.')
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleRemovePhoto = async () => {
    setUploadingPhoto(true)
    setError('')
    setSuccess('')
    try {
      const data = await studentService.removeProfilePhoto()
      setForm((prev) => ({ ...prev, avatar: '' }))
      setSelectedFile(null)
      setPreviewUrl('')
      if (data.user) dispatch(updateAuthenticatedUser(data.user))
      setSuccess('Profile photo removed.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to remove profile photo.')
    } finally {
      setUploadingPhoto(false)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.')
      return
    }
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const data = await studentService.updateProfile(form)
      if (data.user) {
        dispatch(updateAuthenticatedUser(data.user))
        setCompletion(data.user.profileCompletion ?? 100)
      }
      if (form.currentQualification) {
        dispatch(setPreviewEducationLevel(form.currentQualification))
      }
      setEditing(false)
      setSuccess('Profile saved to MongoDB and synced with your dashboard.')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.')
    } finally {
      setSaving(false)
    }
  }

  const displayedAvatar = previewUrl || form.avatar

  return (
    <DashboardLayout>
      {loading ? (
        <PageLoader label="Loading your profile..." />
      ) : (
        <div className="mx-auto max-w-4xl space-y-5">
          <PageHeader
            title="My Profile"
            subtitle="Manage your personal details, education level, and career preferences."
            actions={
              !editing ? (
                <Button variant="primary" onClick={() => setEditing(true)}>
                  <Edit3 className="h-4 w-4" />
                  Edit Profile
                </Button>
              ) : null
            }
          />

          {error && <ErrorMessage message={error} />}
          {success && <SuccessMessage message={success} />}

          {/* Compact Header Summary Card */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  {displayedAvatar ? (
                    <img
                      src={displayedAvatar}
                      alt={form.fullName}
                      className="h-16 w-16 rounded-full border-2 border-blue-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1D63ED] font-display text-xl font-bold text-white">
                      {(form.fullName || 'S').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <label
                    htmlFor="avatar-file-input"
                    title="Choose profile photo"
                    className="absolute -right-1 -bottom-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white bg-[#102042] text-white shadow-xs hover:bg-[#1D63ED]"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <input
                      id="avatar-file-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                    {form.fullName || 'Student'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{form.email}</p>
                  {form.currentQualification && (
                    <span className="mt-1.5 inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300">
                      {form.currentQualification}
                      {form.stream ? ` • ${form.stream}` : ''}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {previewUrl && (
                  <Button variant="primary" onClick={handleUploadPhoto} loading={uploadingPhoto}>
                    <Upload className="h-4 w-4" />
                    Save Photo
                  </Button>
                )}
                {form.avatar && !previewUrl && (
                  <Button variant="danger" onClick={handleRemovePhoto} loading={uploadingPhoto}>
                    <Trash2 className="h-4 w-4" />
                    Remove Photo
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Profile Completion</span>
                <span className="text-[#0F1F40] dark:text-white">{completion}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>
          </section>

          {/* Compact Read/Edit Form */}
          <form onSubmit={handleSaveProfile} className="space-y-5">
            {/* Personal */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                Personal Information
              </h3>
              {editing ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <InputField
                    id="profile-fullname"
                    name="fullName"
                    placeholder="Full Name"
                    icon={User}
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                  <InputField
                    id="profile-mobile"
                    name="mobile"
                    placeholder="Phone Number (Optional)"
                    icon={Phone}
                    value={form.mobile}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-state"
                    name="state"
                    placeholder="State (e.g., Telangana)"
                    icon={MapPin}
                    value={form.state}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-city"
                    name="city"
                    placeholder="City (e.g., Hyderabad)"
                    icon={MapPin}
                    value={form.city}
                    onChange={handleChange}
                  />
                </div>
              ) : (
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Full Name</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">{form.fullName || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Email</dt>
                    <dd className="flex items-center gap-1.5 font-medium text-[#0F1F40] dark:text-white">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      {form.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Phone</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">{form.mobile || 'Not added'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Location</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">
                      {[form.city, form.state].filter(Boolean).join(', ') || 'Not added'}
                    </dd>
                  </div>
                </dl>
              )}
            </section>

            {/* Educational */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                Educational Details
              </h3>
              {editing ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Dropdown
                    id="profile-qualification"
                    name="currentQualification"
                    label="Current Qualification"
                    value={form.currentQualification}
                    onChange={handleChange}
                    options={EDUCATION_LEVELS.map((l) => l.id)}
                    placeholder="Select education level"
                  />
                  <InputField
                    id="profile-stream"
                    name="stream"
                    placeholder="Branch / Stream (e.g., MPC, CSE)"
                    value={form.stream}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-college"
                    name="collegeOrUniversity"
                    placeholder="College / School / University Name"
                    value={form.collegeOrUniversity}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-board"
                    name="boardOrUniversity"
                    placeholder="Board / University"
                    value={form.boardOrUniversity}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-year"
                    name="passingYear"
                    type="number"
                    placeholder="Passing Year (e.g., 2026)"
                    value={form.passingYear}
                    onChange={handleChange}
                  />
                  <InputField
                    id="profile-percentage"
                    name="percentage"
                    type="number"
                    placeholder="Marks / Percentage (Optional)"
                    value={form.percentage}
                    onChange={handleChange}
                  />
                </div>
              ) : (
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Current Qualification</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">
                      {form.currentQualification || 'Not set'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Branch / Stream</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">{form.stream || 'Not set'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">College / University</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">
                      {form.collegeOrUniversity || form.boardOrUniversity || 'Not set'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Passing Year / Marks</dt>
                    <dd className="font-medium text-[#0F1F40] dark:text-white">
                      {[form.passingYear, form.percentage ? `${form.percentage}%` : '']
                        .filter(Boolean)
                        .join(' • ') || 'Not set'}
                    </dd>
                  </div>
                </dl>
              )}
            </section>

            {/* Preferences */}
            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                Interests &amp; Preferences
              </h3>
              {editing ? (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {INTEREST_OPTIONS.map((item) => {
                      const active = form.interests.includes(item)
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleInterest(item)}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-[#1D63ED] bg-[#1D63ED] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {item}
                        </button>
                      )
                    })}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <InputField
                      id="pref-state"
                      name="preferredState"
                      placeholder="Preferred State"
                      value={form.preferredState}
                      onChange={handleChange}
                    />
                    <InputField
                      id="pref-city"
                      name="preferredCity"
                      placeholder="Preferred City"
                      value={form.preferredCity}
                      onChange={handleChange}
                    />
                    <Dropdown
                      id="pref-budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      options={BUDGET_OPTIONS}
                      placeholder="Budget Range"
                    />
                  </div>
                  <InputField
                    id="pref-goals"
                    name="careerGoals"
                    placeholder="Career Goals"
                    value={form.careerGoals}
                    onChange={handleChange}
                  />
                </div>
              ) : (
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="flex flex-wrap gap-1.5">
                    {form.interests.length > 0 ? (
                      form.interests.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300"
                        >
                          {item}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500">No career interests selected yet.</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <strong className="text-[#0F1F40] dark:text-white">Preferred Location:</strong>{' '}
                    {[form.preferredCity, form.preferredState].filter(Boolean).join(', ') || 'Any'}
                    {form.budget ? ` • Budget: ${form.budget}` : ''}
                  </p>
                  {form.careerGoals && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-[#0F1F40] dark:text-white">Career Goal:</strong>{' '}
                      {form.careerGoals}
                    </p>
                  )}
                </div>
              )}
            </section>

            {editing && (
              <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" loading={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            )}
          </form>
        </div>
      )}
    </DashboardLayout>
  )
}

export default StudentProfilePage
