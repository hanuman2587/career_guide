import { Bookmark, Briefcase, CheckCircle2, GraduationCap, TrendingUp, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import SearchBar from '../../components/common/SearchBar'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'
import { featureService } from '../../services/featureService'

/**
 * Screen 7 — Career Explorer connected to MongoDB /api/careers.
 */
function CareersPage() {
  const { token } = useSelector((state) => state.auth)
  const [careers, setCareers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedCareer, setSelectedCareer] = useState(null)

  useEffect(() => {
    let active = true
    catalogService
      .getCareers()
      .then((data) => {
        if (active) setCareers(data.careers || [])
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load careers.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(careers.map((c) => c.category))).sort()],
    [careers],
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return careers.filter((c) => {
      if (category !== 'All' && c.category !== category) return false
      if (!q) return true
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        (c.technicalSkills || []).some((s) => s.toLowerCase().includes(q))
      )
    })
  }, [careers, category, search])

  const handleSaveCareer = async (career) => {
    if (!token) {
      setError('Please log in to save careers to your account.')
      return
    }
    setError('')
    try {
      await featureService.saveItem({
        itemType: 'career',
        itemId: career._id,
        title: career.title,
        subtitle: career.category,
        meta: career.requiredQualification,
      })
      setNotice(`Saved "${career.title}" to your Saved Items!`)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save career.')
    }
  }

  const content = (
    <div className="space-y-6">
      <PageHeader
        title="Explore Career Options"
        subtitle="Find the right career path with required qualifications, skills, salary context, and learning roadmaps."
        showBack={Boolean(token)}
      />

      <div className="space-y-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search careers, skills, or categories..."
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#1D63ED] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1D63ED] dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && <ErrorMessage message={error} />}
      {notice && <SuccessMessage message={notice} />}

      {loading ? (
        <PageLoader label="Loading careers from MongoDB..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No careers matched your filter"
          description="Try clearing the search query or choosing another category."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((career) => (
            <article
              key={career._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-400">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {career.category}
                  </span>
                </div>
                <h2 className="mt-3.5 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                  {career.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {career.description}
                </p>
                <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {career.salaryContext}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <Button variant="soft" className="flex-1" onClick={() => setSelectedCareer(career)}>
                  View Details
                </Button>
                <button
                  type="button"
                  onClick={() => handleSaveCareer(career)}
                  aria-label={`Save ${career.title}`}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-blue-50 hover:text-[#1D63ED] dark:border-slate-700 dark:text-slate-300"
                >
                  <Bookmark className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedCareer && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300">
                  {selectedCareer.category}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
                  {selectedCareer.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCareer(null)}
                aria-label="Close"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 dark:border-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{selectedCareer.description}</p>

            <div className="mt-5 space-y-4 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                <p className="flex items-center gap-1.5 font-bold text-[#0F1F40] dark:text-white">
                  <GraduationCap className="h-4 w-4 text-[#1D63ED]" />
                  Required Qualification &amp; Eligibility
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{selectedCareer.requiredQualification}</p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">{selectedCareer.eligibility}</p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0F1F40] dark:text-white">Technical &amp; Soft Skills</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[...(selectedCareer.technicalSkills || []), ...(selectedCareer.softSkills || [])].map((s) => (
                    <span key={s} className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1D63ED] dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 font-display font-bold text-[#0F1F40] dark:text-white">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                  Learning Roadmap
                </h3>
                <ol className="mt-2 space-y-1.5">
                  {(selectedCareer.learningRoadmap || []).map((step, i) => (
                    <li key={step} className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>
                        <strong>Step {i + 1}:</strong> {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-xl border border-slate-100 p-4 dark:border-slate-800">
                <p><strong>Job Roles:</strong> {(selectedCareer.jobRoles || []).join(', ')}</p>
                <p className="mt-1"><strong>Entrance Exams:</strong> {(selectedCareer.entranceExams || []).join(', ') || 'Role dependent'}</p>
                <p className="mt-1"><strong>Career Growth:</strong> {selectedCareer.careerGrowth}</p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">{selectedCareer.salaryContext}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  if (token) return <DashboardLayout>{content}</DashboardLayout>
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC] dark:bg-[#081023]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-10">{content}</main>
      <Footer />
    </div>
  )
}

export default CareersPage
