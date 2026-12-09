import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Footer from '../../components/common/Footer'
import PageHeader from '../../components/common/PageHeader'
import CourseSection from '../../components/courses/CourseSection'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import EducationLevel from '../../components/onboarding/EducationLevel'
import Navbar from '../../components/layout/Navbar'
import { getCatalogForLevel } from '../../utils/educationCatalog'

function EducationExplorerPage() {
  const { token } = useSelector((state) => state.auth)
  const [educationLevel, setEducationLevel] = useState('10th Class')
  const catalog = getCatalogForLevel(educationLevel)

  const content = (
    <div className="space-y-6">
      <PageHeader
        title="Explore Education Paths"
        subtitle="Choose an education stage to review example courses and possible next steps."
        showBack={Boolean(token)}
      />
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7">
        <EducationLevel selectedLevel={educationLevel} onSelect={setEducationLevel} />
        <CourseSection courses={catalog.courses} levelLabel={educationLevel} />
        {!token && (
          <div className="mt-6 text-center text-sm text-slate-600 dark:text-slate-300">
            Create a profile for recommendations tailored to your education and location.{' '}
            <Link to="/register" className="font-semibold text-[#1D63ED] hover:underline">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  )

  if (token) {
    return <DashboardLayout>{content}</DashboardLayout>
  }

  return (
    <div className="min-h-screen bg-[#F4F7FC] dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">{content}</main>
      <Footer />
    </div>
  )
}

export default EducationExplorerPage
