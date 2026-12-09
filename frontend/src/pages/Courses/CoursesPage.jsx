import { BarChart2, Briefcase, Clock, ExternalLink, Heart } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ErrorMessage, SuccessMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import Dropdown from '../../components/common/Dropdown'
import EmptyState from '../../components/common/EmptyState'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import SearchBar from '../../components/common/SearchBar'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'
import { featureService } from '../../services/featureService'
import { getCourseThumbnail } from '../../utils/mediaCatalog'

const LEVEL_FILTERS = ['All', 'Beginner', 'Intermediate', 'Advanced']

function CoursesPage() {
  const { token } = useSelector((state) => state.auth)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [level, setLevel] = useState('All')
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    let active = true

    catalogService
      .getCourses()
      .then((data) => {
        if (active) setCourses(data.courses || [])
      })
      .catch((err) => {
        if (active) {
          setError(
            err.response?.data?.message ||
              'Unable to load courses from the server. Ensure the backend API is running.',
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(
    () => Array.from(new Set(courses.map((c) => c.category))).sort(),
    [courses],
  )

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase()
    return courses.filter((course) => {
      if (category && course.category !== category) return false
      if (level !== 'All' && course.level !== level) return false
      if (!q) return true
      return (
        course.title.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q) ||
        course.skillsCovered?.some((skill) => skill.toLowerCase().includes(q))
      )
    })
  }, [courses, category, level, search])

  const content = (
    <div className="space-y-6">
      <PageHeader
        title="Technology & Career Courses"
        subtitle="Explore industry-ready programming, full-stack, AI, cloud, and cybersecurity courses."
        showBack={Boolean(token)}
      />

      {/* Search & Filter Bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs md:grid-cols-12">
        <div className="md:col-span-6">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses or skills (e.g., Python, React, AI)..."
          />
        </div>
        <div className="md:col-span-3">
          <Dropdown
            id="course-category-filter"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categories}
            placeholder="All Categories"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5 md:col-span-3">
          {LEVEL_FILTERS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition ${
                level === lvl
                  ? 'bg-[#1D63ED] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-[#1D63ED]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {error && <ErrorMessage message={error} />}
      {notice && <SuccessMessage message={notice} />}

      {loading ? (
        <PageLoader label="Loading courses from MongoDB..." />
      ) : filteredCourses.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching courses found"
          description="Try clearing your search or selecting a different category or skill level."
          action={
            <Button
              variant="soft"
              onClick={() => {
                setSearch('')
                setCategory('')
                setLevel('All')
              }}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => {
            const detailPath = `${token ? '/student/courses' : '/courses'}/${course.slug || course._id}`
            const demandLabel =
              course.level === 'Advanced'
                ? 'Top Career'
                : course.level === 'Intermediate'
                  ? 'In Demand'
                  : 'High Demand'
            const externalUrl =
              course.youtubeEnglish?.[0]?.url ||
              `https://www.youtube.com/results?search_query=${encodeURIComponent(`${course.title} full course`)}`

            const handleSaveCourse = async () => {
              if (!token) {
                setNotice('Please login to save courses to your Saved Items.')
                return
              }
              try {
                await featureService.addSavedItem({
                  itemType: 'course',
                  itemId: course._id || course.slug,
                  title: course.title,
                  subtitle: `${course.category} • ${course.duration}`,
                  meta: course.level,
                })
                setNotice(`Saved "${course.title}" to your Saved Items.`)
              } catch (err) {
                setNotice(err.response?.data?.message || 'Course is already in your Saved Items.')
              }
            }

            return (
              <article
                key={course._id || course.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                    <img
                      src={getCourseThumbnail(course)}
                      alt={`${course.title} thumbnail`}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                      {course.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h2 className="font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                      {course.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {course.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BarChart2 className="h-3.5 w-3.5 text-slate-400" />
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                        {demandLabel}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
                  <Link to={detailPath} className="flex-1">
                    <Button variant="soft" className="w-full justify-center">
                      View Details
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={handleSaveCourse}
                    aria-label={`Save ${course.title}`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Heart className="h-4 w-4" />
                  </button>
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`External resource for ${course.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-[#1D63ED] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Course Details Modal */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1D63ED]">
                    {selectedCourse.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {selectedCourse.level} • {selectedCourse.duration}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#0F1F40]">
                  {selectedCourse.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Close details"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedCourse.description}
            </p>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h3 className="font-display font-bold text-[#0F1F40]">Skills Covered</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(selectedCourse.skillsCovered || []).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-blue-200 bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-[#1D63ED]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#0F1F40]">
                    <Layers className="h-4 w-4 text-[#1D63ED]" />
                    Prerequisites
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
                    {(selectedCourse.prerequisites || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-[#0F1F40]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Learning Outcomes
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
                    {(selectedCourse.learningOutcomes || []).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0F1F40]">Career Opportunities</h3>
                <p className="mt-1 text-xs text-slate-600">
                  {(selectedCourse.careerOpportunities || []).join(' • ')}
                </p>
              </div>

              <div>
                <h3 className="font-display font-bold text-[#0F1F40]">
                  Recommended Learning Resources
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-600">
                  {(selectedCourse.recommendedResources || []).map((res) => (
                    <li key={res}>{res}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  if (token) {
    return <DashboardLayout>{content}</DashboardLayout>
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-10">{content}</main>
      <Footer />
    </div>
  )
}

export default CoursesPage
