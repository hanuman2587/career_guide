import { Bookmark, ClipboardList, Plus, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import Dropdown from '../../components/common/Dropdown'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import InputField from '../../components/forms/InputField'
import { featureService } from '../../services/featureService'

const STATUS_OPTIONS = [
  'Interested',
  'Preparing',
  'Applied',
  'Under Review',
  'Accepted',
  'Rejected',
]

/**
 * Screen 9 — Save & Track (Saved Colleges, Saved Careers/Courses, My Applications).
 */
function SavedAndTrackPage({ initialTab = 'colleges' }) {
  const [tab, setTab] = useState(initialTab)
  const [savedItems, setSavedItems] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [newApp, setNewApp] = useState({
    collegeName: '',
    course: '',
    status: 'Interested',
    notes: '',
  })

  const loadData = () => {
    Promise.all([featureService.getSavedItems(), featureService.getApplications()])
      .then(([savedRes, appRes]) => {
        setSavedItems(savedRes.items || [])
        setApplications(appRes.applications || [])
      })
      .catch((err) => setError(err.response?.data?.message || 'Unable to load saved data.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [])

  const savedColleges = savedItems.filter((i) => i.itemType === 'college')
  const savedCareers = savedItems.filter((i) => i.itemType !== 'college')

  const handleRemoveSaved = async (id) => {
    setError('')
    setNotice('')
    try {
      await featureService.removeSavedItem(id)
      setSavedItems((prev) => prev.filter((item) => item._id !== id))
      setNotice('Removed from saved items.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to remove item.')
    }
  }

  const handleAddApplication = async (e) => {
    e.preventDefault()
    if (!newApp.collegeName.trim() || !newApp.course.trim()) {
      setError('Please enter both college name and course.')
      return
    }
    setError('')
    setNotice('')
    try {
      const data = await featureService.createApplication(newApp)
      setApplications((prev) => [data.application, ...prev])
      setNewApp({ collegeName: '', course: '', status: 'Interested', notes: '' })
      setNotice('Application added to tracker.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add application.')
    }
  }

  const handleStatusChange = async (id, status) => {
    setError('')
    try {
      const data = await featureService.updateApplication(id, { status })
      setApplications((prev) => prev.map((a) => (a._id === id ? data.application : a)))
      setNotice('Application status updated.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update status.')
    }
  }

  const handleDeleteApplication = async (id) => {
    setError('')
    try {
      await featureService.deleteApplication(id)
      setApplications((prev) => prev.filter((a) => a._id !== id))
      setNotice('Application deleted.')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete application.')
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Save & Track"
          subtitle="Manage your saved colleges, saved careers/courses, and application statuses."
        />

        {/* Tabs */}
        <div className="flex flex-wrap gap-6 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: 'colleges', label: `Saved Colleges (${savedColleges.length})` },
            { id: 'careers', label: `Saved Careers & Courses (${savedCareers.length})` },
            { id: 'applications', label: `My Applications (${applications.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer border-b-2 pb-3 text-sm font-semibold transition ${
                tab === item.id
                  ? 'border-[#1D63ED] text-[#1D63ED] dark:text-blue-400'
                  : 'border-transparent text-slate-500 hover:text-[#0F1F40] dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {error && <ErrorMessage message={error} />}
        {notice && <SuccessMessage message={notice} />}

        {loading ? (
          <PageLoader label="Loading your saved items..." />
        ) : (
          <>
            {tab === 'colleges' &&
              (savedColleges.length === 0 ? (
                <EmptyState
                  icon={Bookmark}
                  title="No saved colleges yet"
                  description="Browse colleges and click the Save button to bookmark them here."
                  action={
                    <Link to="/student/colleges">
                      <Button variant="primary">Explore Colleges</Button>
                    </Link>
                  }
                />
              ) : (
                <div className="space-y-3">
                  {savedColleges.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link to={`/student/colleges/${item.itemId}`}>
                          <Button variant="soft">View Details</Button>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleRemoveSaved(item._id)}
                          aria-label={`Remove ${item.title}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

            {tab === 'careers' &&
              (savedCareers.length === 0 ? (
                <EmptyState
                  icon={Bookmark}
                  title="No saved careers or courses yet"
                  description="Bookmark careers or courses while exploring to revisit them here."
                  action={
                    <Link to="/student/careers">
                      <Button variant="primary">Explore Careers</Button>
                    </Link>
                  }
                />
              ) : (
                <div className="space-y-3">
                  {savedCareers.map((item) => (
                    <div
                      key={item._id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D63ED] uppercase dark:bg-blue-950/60 dark:text-blue-300">
                          {item.itemType}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold text-[#0F1F40] dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.subtitle} {item.meta ? `• ${item.meta}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSaved(item._id)}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ))}

            {tab === 'applications' && (
              <div className="space-y-6">
                <form
                  onSubmit={handleAddApplication}
                  className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <InputField
                      id="app-college"
                      name="collegeName"
                      placeholder="College Name (e.g., CBIT)"
                      value={newApp.collegeName}
                      onChange={(e) => setNewApp((p) => ({ ...p, collegeName: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <InputField
                      id="app-course"
                      name="course"
                      placeholder="Course (e.g., B.Tech CSE)"
                      value={newApp.course}
                      onChange={(e) => setNewApp((p) => ({ ...p, course: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <Dropdown
                      id="app-status"
                      name="status"
                      value={newApp.status}
                      onChange={(e) => setNewApp((p) => ({ ...p, status: e.target.value }))}
                      options={STATUS_OPTIONS}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" fullWidth>
                      <Plus className="h-4 w-4" />
                      Add
                    </Button>
                  </div>
                </form>

                {applications.length === 0 ? (
                  <EmptyState
                    icon={ClipboardList}
                    title="No applications tracked yet"
                    description="Add a college and course above to start tracking your admission progress."
                  />
                ) : (
                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div
                        key={app._id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                      >
                        <div>
                          <h3 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                            {app.collegeName}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300">
                            {app.course} • Updated {new Date(app.updatedAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <select
                            value={app.status}
                            onChange={(e) => handleStatusChange(app._id, e.target.value)}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F1F40] dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteApplication(app._id)}
                            aria-label="Delete application"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default SavedAndTrackPage
