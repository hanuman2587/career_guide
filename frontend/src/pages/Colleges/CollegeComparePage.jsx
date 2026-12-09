import { Scale } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { ErrorMessage } from '../../components/common/AlertMessage'
import Dropdown from '../../components/common/Dropdown'
import EmptyState from '../../components/common/EmptyState'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import Navbar from '../../components/layout/Navbar'
import { catalogService } from '../../services/catalogService'

function CollegeComparePage() {
  const [searchParams] = useSearchParams()
  const { token } = useSelector((state) => state.auth)
  const [colleges, setColleges] = useState([])
  const [selectedIds, setSelectedIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    catalogService
      .getColleges()
      .then((data) => {
        if (!active) return
        const list = data.colleges || []
        setColleges(list)

        const fromQuery = (searchParams.get('ids') || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
        if (fromQuery.length >= 2) {
          setSelectedIds(fromQuery.slice(0, 4))
        } else {
          const tsTop = list.filter((c) => c.isTelanganaTop).slice(0, 3).map((c) => c._id)
          setSelectedIds(tsTop.length >= 2 ? tsTop : list.slice(0, 3).map((c) => c._id))
        }
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Unable to load colleges.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [searchParams])

  const selectedColleges = selectedIds
    .map((id) => colleges.find((c) => c._id === id))
    .filter(Boolean)

  const handleSelectSlot = (slotIndex, collegeId) => {
    setSelectedIds((prev) => {
      const next = [...prev]
      next[slotIndex] = collegeId
      return next.filter(Boolean)
    })
  }

  const options = colleges.map((c) => ({ value: c._id, label: `${c.name} (${c.city})` }))

  const content = (
    <div className="space-y-6">
      <PageHeader
        title="Compare Colleges"
        subtitle="Compare up to 4 colleges side by side on courses, eligibility, fees, facilities, and verified disclosures."
        showBack={Boolean(token)}
      />

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <PageLoader label="Loading college comparison..." />
      ) : colleges.length === 0 ? (
        <EmptyState icon={Scale} title="No colleges available" description="Check backend connectivity." />
      ) : (
        <>
          <div className="grid gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((slot) => (
              <Dropdown
                key={slot}
                id={`compare-slot-${slot}`}
                name={`slot-${slot}`}
                label={`College ${slot + 1}`}
                value={selectedIds[slot] || ''}
                onChange={(e) => handleSelectSlot(slot, e.target.value)}
                options={options}
                placeholder="Choose college..."
              />
            ))}
          </div>

          {selectedColleges.length >= 2 ? (
            <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
                    <th className="w-44 p-4 font-display font-bold text-[#0F1F40] dark:text-white">
                      Criteria
                    </th>
                    {selectedColleges.map((c) => (
                      <th key={c._id} className="p-4 font-display font-bold text-[#1D63ED] dark:text-blue-400">
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                  <tr>
                    <td className="p-4 font-semibold">Location &amp; Type</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">
                        {c.city}, {c.state} ({c.type})
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Courses / Branches</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">{(c.branches || []).join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Eligibility &amp; Admission</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">{c.eligibility} • {c.admissionProcess}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Fees Disclosure</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">{c.approxFee}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Placement Disclosure</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">
                        {c.placementSummary}
                        <span className="mt-1 block text-xs text-slate-500">
                          Source: {c.dataSource}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Hostel &amp; Facilities</td>
                    {selectedColleges.map((c) => (
                      <td key={c._id} className="p-4">
                        {c.hostelAvailable ? 'Hostel Available' : 'Check campus portal'} •{' '}
                        {(c.facilities || []).join(', ')}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              icon={Scale}
              title="Select at least 2 colleges"
              description="Choose two or more colleges above to view the side-by-side comparison table."
            />
          )}
        </>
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

export default CollegeComparePage
