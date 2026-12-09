import { Building2, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Globe, Images, MapPin, Phone, X } from 'lucide-react'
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
import { getCollegeMedia } from '../../utils/mediaCatalog'

const TABS = ['Overview', 'Courses', 'Placements', 'Contact']

/**
 * Screen 6 — College Details page connected to /api/colleges/:id.
 */
function CollegeDetailsPage() {
  const { id } = useParams()
  const { token } = useSelector((state) => state.auth)
  const [college, setCollege] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('Overview')
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const media = college ? getCollegeMedia(college) : null

  useEffect(() => {
    let active = true
    catalogService
      .getCollegeById(id)
      .then((data) => {
        if (active) setCollege(data.college || null)
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load college details.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  const body = loading ? (
    <PageLoader label="Loading college details..." />
  ) : error ? (
    <ErrorMessage message={error} />
  ) : !college ? (
    <ErrorMessage message="College record not found." />
  ) : (
    <div className="space-y-6">
      <PageHeader
        title={college.name}
        subtitle={`${college.city}, ${college.state} • ${college.type}`}
        showBack
        backTo={token ? '/student/colleges' : '/colleges'}
        actions={
          <a href={college.officialWebsite} target="_blank" rel="noreferrer">
            <Button variant="primary">
              Official Website
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        }
      />

      {/* Hero Summary Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative flex min-h-[240px] flex-col justify-end overflow-hidden bg-slate-900 p-6 text-white sm:min-h-[290px] sm:p-8">
          <img
            src={media.heroUrl}
            alt={`${college.name} campus`}
            onError={(e) => {
              if (e.currentTarget.src !== media.fallbackUrl) {
                e.currentTarget.src = media.fallbackUrl
              }
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/50 to-slate-900/20" />
          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <Building2 className="h-3.5 w-3.5" />
              {college.type}
            </span>
            {college.establishedYear && (
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                Established {college.establishedYear}
              </span>
            )}
          </div>
          <h2 className="relative z-10 mt-4 font-display text-2xl font-bold sm:text-3xl">{college.name}</h2>
          <p className="relative z-10 mt-1.5 flex items-center gap-1.5 text-sm text-blue-100">
            <MapPin className="h-4 w-4" />
            {college.city}, {college.state}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-6 border-b border-slate-200 px-6">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer border-b-2 py-3.5 text-sm font-semibold transition ${
                activeTab === tab
                  ? 'border-[#1D63ED] text-[#1D63ED]'
                  : 'border-transparent text-slate-500 hover:text-[#0F1F40]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'Overview' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">Eligibility</p>
                <p className="mt-1.5 text-sm font-medium text-[#0F1F40]">{college.eligibility}</p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <p className="text-xs font-semibold text-slate-500 uppercase">Admission Process</p>
                <p className="mt-1.5 text-sm font-medium text-[#0F1F40]">
                  {college.admissionProcess}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:col-span-2 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Approximate Fee Structure
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#0F1F40] dark:text-white">{college.approxFee}</p>
              </div>
              {college.branchFees?.length > 0 && (
                <div className="sm:col-span-2 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    Sample Branch-Wise Fee Structure (SAMPLE/DEMO — verify on official college portal)
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <tr>
                        <th className="px-4 py-2.5">Branch</th>
                        <th className="px-4 py-2.5">Tuition Fee</th>
                        <th className="px-4 py-2.5">Other Fees</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {college.branchFees.map((row) => (
                        <tr key={row.branch}>
                          <td className="px-4 py-2.5 font-semibold text-[#0F1F40] dark:text-white">{row.branch}</td>
                          <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.tuitionFee}</td>
                          <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.otherFees}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Courses' && (
            <div>
              <h3 className="font-display text-base font-bold text-[#0F1F40]">
                Available Courses &amp; Branches
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {(college.branches || []).map((branch) => (
                  <div
                    key={branch}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-[#0F1F40]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63ED]" />
                    <span>{branch}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Placements' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-700">{college.placementSummary}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Average Package</p>
                  <p className="mt-1 text-sm font-bold text-[#0F1F40]">{college.averagePackage}</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">Highest Package</p>
                  <p className="mt-1 text-sm font-bold text-[#0F1F40]">{college.highestPackage}</p>
                </div>
              </div>
              {college.branchPlacements?.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    Branch-Wise Placement Statistics (SAMPLE/DEMO data for demonstration)
                  </div>
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <tr>
                        <th className="px-3 py-2.5">Branch</th>
                        <th className="px-3 py-2.5">Year</th>
                        <th className="px-3 py-2.5">Placed</th>
                        <th className="px-3 py-2.5">%</th>
                        <th className="px-3 py-2.5">Highest</th>
                        <th className="px-3 py-2.5">Average</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {college.branchPlacements.map((bp) => (
                        <tr key={bp.branch}>
                          <td className="px-3 py-2.5 font-semibold text-[#0F1F40] dark:text-white">{bp.branch}</td>
                          <td className="px-3 py-2.5 text-slate-500">{bp.year}</td>
                          <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{bp.placed}/{bp.eligible}</td>
                          <td className="px-3 py-2.5 font-semibold text-emerald-600">{bp.percentage}</td>
                          <td className="px-3 py-2.5 text-slate-700 dark:text-slate-200">{bp.highestPackage}</td>
                          <td className="px-3 py-2.5 text-slate-700 dark:text-slate-200">{bp.averagePackage}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="text-xs text-slate-500">Source: {college.dataSource}</p>
            </div>
          )}

          {activeTab === 'Contact' && (
            <div className="space-y-3 text-sm text-slate-700">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#1D63ED]" />
                <span>{college.contactInfo}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#1D63ED]" />
                <a
                  href={college.officialWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#1D63ED] hover:underline"
                >
                  {college.officialWebsite}
                </a>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Campus Photo Gallery */}
      {media?.gallery?.length > 0 && (
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Images className="h-5 w-5 text-[#1D63ED]" />
              <h3 className="font-display text-lg font-bold text-[#0F1F40] dark:text-white">
                Campus Photo Gallery
              </h3>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Click any photo to enlarge
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.gallery.map((photo, idx) => (
              <button
                key={`${photo.caption}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus:outline-none dark:border-slate-800 dark:bg-slate-800"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== media.fallbackUrl) {
                      e.currentTarget.src = media.fallbackUrl
                    }
                  }}
                  className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent p-3 text-xs font-medium text-white">
                  {photo.caption}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxIndex !== null && media?.gallery?.[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-950/70 text-white hover:bg-slate-950"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={media.gallery[lightboxIndex].url}
              alt={media.gallery[lightboxIndex].caption}
              onError={(e) => {
                if (e.currentTarget.src !== media.fallbackUrl) {
                  e.currentTarget.src = media.fallbackUrl
                }
              }}
              className="max-h-[75vh] w-full object-contain bg-slate-950"
            />
            <div className="flex items-center justify-between gap-4 border-t border-slate-800 px-5 py-3 text-sm text-white">
              <span>{media.gallery[lightboxIndex].caption}</span>
              {media.gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + media.gallery.length) % media.gallery.length)
                    }
                    aria-label="Previous photo"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-slate-300">
                    {lightboxIndex + 1} / {media.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % media.gallery.length)}
                    aria-label="Next photo"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )

  if (token) {
    return <DashboardLayout>{body}</DashboardLayout>
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-10">{body}</main>
      <Footer />
    </div>
  )
}

export default CollegeDetailsPage
