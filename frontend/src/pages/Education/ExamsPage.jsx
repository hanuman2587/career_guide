import { Award, ExternalLink } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { ErrorMessage } from '../../components/common/AlertMessage'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import SearchBar from '../../components/common/SearchBar'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'

function ExamsPage() {
  const { token } = useSelector((state) => state.auth)
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    let active = true
    catalogService
      .getExams()
      .then((data) => {
        if (active) setExams(data.exams || [])
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load entrance exams.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return exams
    return exams.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.conductingBody.toLowerCase().includes(q) ||
        e.syllabusSummary.toLowerCase().includes(q),
    )
  }, [exams, search])

  const content = (
    <div className="space-y-6">
      <PageHeader
        title="Entrance Examinations Explorer"
        subtitle="Verified eligibility, exam patterns, syllabus summaries, and official portals."
        showBack={Boolean(token)}
      />

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search JEE, NEET, EAPCET, CUET, CAT, GATE, ECET..."
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <PageLoader label="Loading entrance examinations..." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((exam) => (
            <article
              key={exam._id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300">
                    {exam.educationLevel}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                  {exam.name}
                </h2>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Conducting Body: {exam.conductingBody}
                </p>

                <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <p><strong>Eligibility:</strong> {exam.eligibility}</p>
                  <p><strong>Pattern:</strong> {exam.examPattern}</p>
                  <p><strong>Syllabus:</strong> {exam.syllabusSummary}</p>
                  <p><strong>Application:</strong> {exam.applicationProcess}</p>
                  <p className="text-amber-700 dark:text-amber-300">
                    <strong>Dates:</strong> {exam.importantDatesNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href={exam.officialWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D63ED] hover:underline dark:text-blue-400"
                >
                  Official Exam Portal <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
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

export default ExamsPage
