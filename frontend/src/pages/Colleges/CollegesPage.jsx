import { Building2, CheckSquare, ExternalLink, Heart, MapPin, Scale, Square } from 'lucide-react'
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
import { getCollegeMedia } from '../../utils/mediaCatalog'

const COLLEGE_TYPES = ['IIT', 'NIT', 'IIIT', 'Government', 'Private', 'University']

/**
 * Screen 5 — College Search & Telangana Top 20 Engineering Colleges Explorer.
 */
function CollegesPage() {
  const { token } = useSelector((state) => state.auth)
  const [colleges, setColleges] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [telanganaOnly, setTelanganaOnly] = useState(false)
  const [search, setSearch] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [courseFilter, setCourseFilter] = useState('')
  const [compareIds, setCompareIds] = useState([])

  useEffect(() => {
    let active = true
    catalogService
      .getColleges()
      .then((data) => {
        if (active) setColleges(data.colleges || [])
      })
      .catch((err) => {
        if (active) {
          setError(
            err.response?.data?.message ||
              'Unable to load colleges from the server. Ensure the backend API is running.',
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

  const states = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.state))).sort(),
    [colleges],
  )
  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          colleges
            .filter((c) => (!stateFilter && !telanganaOnly) || (telanganaOnly ? c.state === 'Telangana' : c.state === stateFilter))
            .map((c) => c.city),
        ),
      ).sort(),
    [colleges, stateFilter, telanganaOnly],
  )
  const branches = useMemo(
    () => Array.from(new Set(colleges.flatMap((c) => c.branches || []))).sort(),
    [colleges],
  )

  const filteredColleges = useMemo(() => {
    const q = search.trim().toLowerCase()
    return colleges.filter((college) => {
      if (telanganaOnly && !college.isTelanganaTop && college.state !== 'Telangana') return false
      if (stateFilter && college.state !== stateFilter) return false
      if (cityFilter && college.city !== cityFilter) return false
      if (typeFilter && college.type !== typeFilter) return false
      if (courseFilter && !(college.branches || []).includes(courseFilter)) return false
      if (!q) return true
      return (
        college.name.toLowerCase().includes(q) ||
        college.city.toLowerCase().includes(q) ||
        college.state.toLowerCase().includes(q) ||
        (college.branches || []).some((b) => b.toLowerCase().includes(q))
      )
    })
  }, [colleges, telanganaOnly, stateFilter, cityFilter, typeFilter, courseFilter, search])

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 4
          ? [...prev, id]
          : prev,
    )
  }

  const handleSaveCollege = async (college) => {
    if (!token) {
      setError('Please log in to save colleges to your account.')
      return
    }
    setError('')
    try {
      await featureService.saveItem({
        itemType: 'college',
        itemId: college._id,
        title: college.name,
        subtitle: `${college.city}, ${college.state}`,
        meta: college.type,
      })
      setNotice(`Saved "${college.name}" to your Saved Colleges!`)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save college.')
    }
  }

  const detailBasePath = token ? '/student/colleges' : '/colleges'
  const comparePath = token ? '/student/compare' : '/compare'

  const content = (
    <div className="space-y-6">
      <PageHeader
        title={telanganaOnly ? 'Top 20+ Engineering Colleges in Telangana' : 'Find Colleges'}
        subtitle="Curated college discovery across India & Telangana. Verify current fees and placements on official portals."
        showBack={Boolean(token)}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button
              variant={telanganaOnly ? 'primary' : 'soft'}
              onClick={() => {
                setTelanganaOnly((prev) => !prev)
                setStateFilter('')
              }}
            >
              {telanganaOnly ? 'Showing Telangana Top 20+' : 'Telangana Top 20+ Colleges'}
            </Button>
            {compareIds.length >= 2 && (
              <Link to={`${comparePath}?ids=${compareIds.join(',')}`}>
                <Button variant="primary">
                  <Scale className="h-4 w-4" />
                  Compare ({compareIds.length})
                </Button>
              </Link>
            )}
          </div>
        }
      />

      {/* Search & Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SearchBar
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search CBIT, Vasavi, IIT, NIT, city, branch..."
          />
        </div>
        <div className="lg:col-span-2">
          <Dropdown
            id="college-state-filter"
            name="state"
            value={stateFilter}
            onChange={(e) => {
              setStateFilter(e.target.value)
              setTelanganaOnly(false)
              setCityFilter('')
            }}
            options={states}
            placeholder="All States"
          />
        </div>
        <div className="lg:col-span-2">
          <Dropdown
            id="college-city-filter"
            name="city"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            options={cities}
            placeholder="All Cities"
          />
        </div>
        <div className="lg:col-span-2">
          <Dropdown
            id="college-type-filter"
            name="type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            options={COLLEGE_TYPES}
            placeholder="College Type"
          />
        </div>
        <div className="lg:col-span-2">
          <Dropdown
            id="college-course-filter"
            name="course"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            options={branches}
            placeholder="All Branches"
          />
        </div>
      </div>

      {error && <ErrorMessage message={error} />}
      {notice && <SuccessMessage message={notice} />}

      {loading ? (
        <PageLoader label="Loading colleges from MongoDB..." />
      ) : filteredColleges.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No matching colleges found"
          description="Try broadening your state, city, college type, or branch filters."
          action={
            <Button
              variant="soft"
              onClick={() => {
                setTelanganaOnly(false)
                setSearch('')
                setStateFilter('')
                setCityFilter('')
                setTypeFilter('')
                setCourseFilter('')
              }}
            >
              Clear All Filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredColleges.map((college) => {
            const isSelected = compareIds.includes(college._id)
            const media = getCollegeMedia(college)
            return (
              <article
                key={college._id || college.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="relative flex h-44 items-end justify-between overflow-hidden bg-slate-900 p-4 text-white">
                    <img
                      src={media.heroUrl}
                      alt={`${college.name} campus`}
                      loading="lazy"
                      onError={(e) => {
                        if (e.currentTarget.src !== media.fallbackUrl) {
                          e.currentTarget.src = media.fallbackUrl
                        }
                      }}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-slate-900/20" />
                    <span className="relative z-10 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                      {college.type}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(college._id)}
                      className="relative z-10 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-950/55 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition hover:bg-slate-950/75"
                    >
                      {isSelected ? (
                        <CheckSquare className="h-3.5 w-3.5 text-emerald-300" />
                      ) : (
                        <Square className="h-3.5 w-3.5" />
                      )}
                      Compare
                    </button>
                  </div>

                  <div className="p-5">
                    <h2 className="font-display text-base font-bold text-[#0F1F40] dark:text-white">
                      {college.name}
                    </h2>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D63ED]" />
                      {college.city}, {college.state}
                    </p>
                    <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-700 dark:text-slate-200">Branches:</strong>{' '}
                      {(college.branches || []).slice(0, 3).join(', ')}
                      {(college.branches || []).length > 3 ? ' +' : ''}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-700 dark:text-slate-200">Admission:</strong>{' '}
                      {college.admissionProcess}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3.5 dark:border-slate-800">
                  <Link to={`${detailBasePath}/${college._id}`} className="flex-1">
                    <Button variant="soft" fullWidth>
                      View Details
                    </Button>
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleSaveCollege(college)}
                    aria-label={`Save ${college.name}`}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-blue-50 hover:text-[#1D63ED] dark:border-slate-700 dark:text-slate-300"
                  >
                    <Heart className="h-4 w-4" />
                  </button>
                  <a
                    href={college.officialWebsite}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit official website of ${college.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-[#1D63ED] dark:border-slate-700 dark:text-slate-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </article>
            )
          })}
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

export default CollegesPage
