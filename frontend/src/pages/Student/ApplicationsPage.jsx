import { Calendar, CheckCircle2, ClipboardList, Clock, FileText, PlusCircle, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import { featureService } from '../../services/featureService'

const STATUS_COLORS = {
  Submitted: 'bg-blue-50 text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300',
  'Under Review': 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  Accepted: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  Rejected: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
}

const TIMELINE_STEPS = ['Submitted', 'Under Review', 'Accepted']

function ApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [selectedApp, setSelectedApp] = useState(null)

  const [collegeName, setCollegeName] = useState('')
  const [courseOrBranch, setCourseOrBranch] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const loadApplications = () => {
    setLoading(true)
    featureService
      .getApplications()
      .then((data) => setApplications(data.applications || []))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load applications.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!collegeName.trim() || !courseOrBranch.trim()) return
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      await featureService.createApplication({
        collegeName: collegeName.trim(),
        courseOrBranch: courseOrBranch.trim(),
        notes: notes.trim(),
        status: 'Submitted',
      })
      setCollegeName('')
      setCourseOrBranch('')
      setNotes('')
      setShowForm(false)
      setNotice('Application submitted and saved to MongoDB.')
      loadApplications()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="My Applications"
          subtitle="Track your submitted college and course applications, statuses, and progress timelines."
          actions={
            <Button variant="primary" onClick={() => setShowForm((prev) => !prev)}>
              <PlusCircle className="h-4 w-4" />
              {showForm ? 'Close Form' : 'New Application'}
            </Button>
          }
        />

        {error && <ErrorMessage message={error} />}
        {notice && <SuccessMessage message={notice} />}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4"
          >
            <h2 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
              Submit New Application
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  College or Institution Name *
                </label>
                <input
                  type="text"
                  required
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="e.g., CBIT Hyderabad / Anurag University"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Course / Branch *
                </label>
                <input
                  type="text"
                  required
                  value={courseOrBranch}
                  onChange={(e) => setCourseOrBranch(e.target.value)}
                  placeholder="e.g., B.Tech Computer Science & Engineering"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Additional Notes / Entrance Rank
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., TG EAPCET Rank, counselling round, or documents ready"
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary" disabled={submitting}>
                <Send className="h-4 w-4" />
                {submitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </div>
          </form>
        )}

        {loading ? (
          <PageLoader label="Loading your submitted applications..." />
        ) : applications.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No applications submitted yet"
            description="Click 'New Application' to submit and track your college or course applications."
          />
        ) : (
          <div className="space-y-4">
            {applications.map((app) => {
              const status = app.status || 'Submitted'
              const badgeClass = STATUS_COLORS[status] || STATUS_COLORS.Submitted
              const stepIdx = TIMELINE_STEPS.indexOf(status)

              return (
                <article
                  key={app._id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          ID: {app._id.slice(-8).toUpperCase()}
                        </span>
                        <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${badgeClass}`}>
                          {status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                        {app.collegeName}
                      </h3>
                      <p className="text-sm font-medium text-[#1D63ED]">{app.courseOrBranch}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar className="h-3.5 w-3.5" />
                        Applied on {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <Button variant="soft" onClick={() => setSelectedApp(app)}>
                      <FileText className="h-4 w-4" />
                      View Details
                    </Button>
                  </div>

                  {/* Status Timeline */}
                  <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {TIMELINE_STEPS.map((step, i) => {
                      const reached = status !== 'Rejected' && (stepIdx >= i || i === 0)
                      return (
                        <div key={step} className="flex flex-1 items-center gap-2">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                              reached
                                ? 'bg-emerald-500 text-white'
                                : 'bg-slate-200 text-slate-500 dark:bg-slate-800'
                            }`}
                          >
                            {reached ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                          </span>
                          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{step}</span>
                          {i < TIMELINE_STEPS.length - 1 && (
                            <div className="h-0.5 flex-1 bg-slate-200 dark:bg-slate-800" />
                          )}
                        </div>
                      )
                    })}
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Application Details Modal */}
        {selectedApp && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
            onClick={() => setSelectedApp(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                Application Details
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Application ID</dt>
                  <dd className="font-mono font-semibold text-[#0F1F40] dark:text-white">{selectedApp._id}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Institution</dt>
                  <dd className="font-semibold text-[#0F1F40] dark:text-white">{selectedApp.collegeName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Course / Branch</dt>
                  <dd className="text-slate-700 dark:text-slate-300">{selectedApp.courseOrBranch}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Status</dt>
                  <dd className="font-semibold text-[#1D63ED]">{selectedApp.status || 'Submitted'}</dd>
                </div>
                {selectedApp.notes && (
                  <div>
                    <dt className="text-xs text-slate-500">Submitted Notes</dt>
                    <dd className="text-slate-700 dark:text-slate-300">{selectedApp.notes}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-6 flex justify-end">
                <Button variant="primary" onClick={() => setSelectedApp(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default ApplicationsPage
