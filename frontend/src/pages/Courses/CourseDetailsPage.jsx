import { BookOpen, CheckCircle2, Clock, Code2, ExternalLink, GraduationCap, Layers, PlayCircle, Rocket } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { ErrorMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'
import { getCourseThumbnail } from '../../utils/mediaCatalog'

function CourseDetailsPage() {
  const { slug } = useParams()
  const { token } = useSelector((state) => state.auth)
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    catalogService
      .getCourseById(slug)
      .then((data) => {
        if (active) setCourse(data.course || null)
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load course details.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [slug])

  const body = loading ? (
    <PageLoader label="Loading course details..." />
  ) : error ? (
    <ErrorMessage message={error} />
  ) : !course ? (
    <ErrorMessage message="Course not found." />
  ) : (
    <div className="space-y-6">
      <PageHeader
        title={course.title}
        subtitle={`${course.category} • ${course.level} • ${course.duration}`}
        showBack
        backTo={token ? '/student/courses' : '/courses'}
      />

      {/* Hero Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="grid md:grid-cols-5">
          <div className="md:col-span-2 bg-slate-900">
            <img
              src={getCourseThumbnail(course)}
              alt={course.title}
              className="h-full min-h-[200px] w-full object-cover"
            />
          </div>
          <div className="p-6 md:col-span-3 space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D63ED] dark:bg-blue-950/60 dark:text-blue-300">
                {course.category}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {course.level}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <Clock className="h-3.5 w-3.5" />
                {course.duration}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{course.description}</p>
            {course.whyLearn && (
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-blue-900/40 dark:bg-blue-950/30 dark:text-slate-300">
                <strong className="text-[#0F1F40] dark:text-white">Why learn this course: </strong>
                {course.whyLearn}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prerequisites & Skills */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <BookOpen className="h-4 w-4 text-[#1D63ED]" />
            Prerequisites
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {(course.prerequisites?.length ? course.prerequisites : ['Basic computer literacy']).map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <Code2 className="h-4 w-4 text-[#1D63ED]" />
            Skills You Will Gain
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {(course.skillsCovered || []).map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 5-Stage Beginner-to-Advanced Learning Roadmap */}
      {course.roadmap?.length > 0 && (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F1F40] dark:text-white">
            <Rocket className="h-5 w-5 text-[#1D63ED]" />
            Beginner-to-Advanced Learning Roadmap
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {course.roadmap.map((step) => (
              <div
                key={step.stage}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <span className="text-xs font-bold uppercase tracking-wide text-[#1D63ED]">{step.stage}</span>
                <h4 className="mt-1 font-display text-sm font-bold text-[#0F1F40] dark:text-white">{step.title}</h4>
                <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {(step.topics || []).map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>
                {step.outcome && (
                  <p className="mt-2.5 border-t border-slate-200 pt-2 text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    Outcome: {step.outcome}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects & Career Opportunities */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <Layers className="h-4 w-4 text-[#1D63ED]" />
            Practical Projects
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {(course.projects || []).map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63ED]" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <GraduationCap className="h-4 w-4 text-[#1D63ED]" />
            Career Opportunities
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {(course.careerOpportunities || []).map((c) => (
              <span
                key={c}
                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* YouTube Learning Resources: English & Telugu */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <PlayCircle className="h-5 w-5 text-red-600" />
            English YouTube Tutorials
          </h3>
          <div className="mt-3 space-y-3">
            {(course.youtubeEnglish || []).map((vid) => (
              <a
                key={vid.title}
                href={vid.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-red-200 hover:bg-red-50/40 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F1F40] dark:text-white">{vid.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{vid.channel}</p>
                </div>
                <Button variant="soft" type="button">
                  Watch
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#0F1F40] dark:text-white">
            <PlayCircle className="h-5 w-5 text-red-600" />
            Telugu YouTube Tutorials
          </h3>
          <div className="mt-3 space-y-3">
            {(course.youtubeTelugu || []).map((vid) => (
              <a
                key={vid.title}
                href={vid.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-red-200 hover:bg-red-50/40 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <div>
                  <p className="text-sm font-semibold text-[#0F1F40] dark:text-white">{vid.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{vid.channel}</p>
                </div>
                <Button variant="soft" type="button">
                  Watch
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  if (token) return <DashboardLayout>{body}</DashboardLayout>

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC] dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-10">{body}</main>
      <Footer />
    </div>
  )
}

export default CourseDetailsPage
