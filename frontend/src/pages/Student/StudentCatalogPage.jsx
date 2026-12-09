import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CareerSection from '../../components/careers/CareerSection'
import CollegeSection from '../../components/colleges/CollegeSection'
import { ErrorMessage, InfoMessage } from '../../components/common/AlertMessage'
import Button from '../../components/common/Button'
import PageHeader from '../../components/common/PageHeader'
import PageLoader from '../../components/common/PageLoader'
import CourseSection from '../../components/courses/CourseSection'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import StudyMaterialSection from '../../components/studyMaterials/StudyMaterialSection'
import SubjectSection from '../../components/subjects/SubjectSection'
import { setPreviewEducationLevel } from '../../redux/studentSlice'
import { useDispatch, useSelector } from 'react-redux'
import { studentService } from '../../services/studentService'
import { getCatalogForLevel } from '../../utils/educationCatalog'
import EducationLevel from '../../components/onboarding/EducationLevel'

const PAGE_DETAILS = {
  education: {
    title: 'Explore Education Paths',
    subtitle: 'Compare education tracks and see the course paths available at each stage.',
  },
  courses: {
    title: 'Courses for Your Education Level',
    subtitle: 'Review course options and outcomes based on your current education stage.',
  },
  colleges: {
    title: 'Colleges & Institutions',
    subtitle: 'Browse institution categories related to your education level and location.',
  },
  careers: {
    title: 'Career Pathways',
    subtitle: 'Explore career directions connected to your current education stage.',
  },
  resources: {
    title: 'Study Resources & Syllabus',
    subtitle: 'Review subjects, study materials, and study plans for your education level.',
  },
}

function StudentCatalogPage({ section }) {
  const dispatch = useDispatch()
  const { onboardingDraft, previewLevel } = useSelector((state) => state.student)
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let active = true
    studentService
      .getDashboard()
      .then((data) => {
        if (active) setDashboardData(data)
      })
      .catch((error) => {
        if (active) {
          setLoadError(error.response?.data?.message || 'Unable to load your saved student profile.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const profile = dashboardData?.profile
  const level =
    previewLevel ||
    onboardingDraft?.educationLevel ||
    profile?.education?.currentQualification ||
    'Intermediate / 12th Class'
  const catalog = getCatalogForLevel(level)
  const city = onboardingDraft?.city || profile?.personal?.city || ''
  const district = onboardingDraft?.district || profile?.personal?.district || ''
  const state = onboardingDraft?.state || profile?.personal?.state || ''
  const locationText = [city, district, state].filter(Boolean).join(', ')

  if (loading) {
    return (
      <DashboardLayout>
        <PageLoader label="Loading your education recommendations..." />
      </DashboardLayout>
    )
  }

  const page = PAGE_DETAILS[section] || PAGE_DETAILS.education

  return (
    <DashboardLayout>
      <PageHeader title={page.title} subtitle={page.subtitle} />

      {loadError && <ErrorMessage message={loadError} className="mt-5" />}
      <InfoMessage
        message="Recommendations use the project’s education catalog and are not live listings or admission guarantees."
        className="mt-5"
      />

      {section === 'education' && (
        <section className="mt-6">
          <EducationLevel
            selectedLevel={level}
            onSelect={(selectedLevel) => dispatch(setPreviewEducationLevel(selectedLevel))}
          />
          <div className="mt-4">
            <Link to="/student/onboarding">
              <Button variant="primary">Update My Education Profile</Button>
            </Link>
          </div>
          <CourseSection courses={catalog.courses} levelLabel={level} />
        </section>
      )}

      {section === 'courses' && <CourseSection courses={catalog.courses} levelLabel={level} />}

      {section === 'colleges' && (
        <CollegeSection
          colleges={catalog.colleges}
          locationText={locationText}
          levelLabel={level}
        />
      )}

      {section === 'careers' && <CareerSection careers={catalog.careers} levelLabel={level} />}

      {section === 'resources' && (
        <>
          <SubjectSection subjects={catalog.subjects} levelLabel={level} />
          <StudyMaterialSection
            materials={catalog.studyMaterials}
            studyPlan={catalog.studyPlan}
            levelLabel={level}
          />
        </>
      )}
    </DashboardLayout>
  )
}

export default StudentCatalogPage
