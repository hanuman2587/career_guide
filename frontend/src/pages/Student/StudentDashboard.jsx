import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import CareerSection from '../../components/careers/CareerSection'
import CollegeSection from '../../components/colleges/CollegeSection'
import { ErrorMessage, InfoMessage } from '../../components/common/AlertMessage'
import PageLoader from '../../components/common/PageLoader'
import CourseSection from '../../components/courses/CourseSection'
import DashboardHeader from '../../components/dashboard/DashboardHeader'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import QuickStats from '../../components/dashboard/QuickStats'
import WelcomeSection from '../../components/dashboard/WelcomeSection'
import EntranceExamSection from '../../components/entranceExams/EntranceExamSection'
import StudyMaterialSection from '../../components/studyMaterials/StudyMaterialSection'
import SubjectSection from '../../components/subjects/SubjectSection'
import { setPreviewEducationLevel } from '../../redux/studentSlice'
import { studentService } from '../../services/studentService'
import { getCatalogForLevel } from '../../utils/educationCatalog'

const PREVIEW_LEVELS = [
  '10th Class',
  'Intermediate / 12th Class',
  'Diploma',
  'Undergraduate',
  'Postgraduate',
]

/**
 * Dynamic Education-Level Student Dashboard.
 * Adapts courses, subjects, study materials, study plan, colleges, exams, and careers
 * to the student's current education level.
 */
function StudentDashboard() {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { onboardingDraft, previewLevel } = useSelector((state) => state.student)

  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dashboardError, setDashboardError] = useState('')

  useEffect(() => {
    let active = true
    studentService
      .getDashboard()
      .then((data) => {
        if (active) setDashboardData(data)
      })
      .catch((error) => {
        if (active) {
          setDashboardError(
            error.response?.data?.message || 'Unable to load your saved student profile.',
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

  if (loading) {
    return (
      <DashboardLayout>
        <PageLoader label="Loading your personalized dashboard..." />
      </DashboardLayout>
    )
  }

  const backendStudent = dashboardData?.student
  const backendProfile = dashboardData?.profile

  const fullName =
    [onboardingDraft?.firstName, onboardingDraft?.middleName, onboardingDraft?.lastName]
      .filter(Boolean)
      .join(' ') ||
    backendStudent?.fullName ||
    user?.fullName ||
    'Student'
  const firstName = fullName.split(' ')[0]

  const savedLevel =
    onboardingDraft?.educationLevel ||
    backendProfile?.education?.currentQualification ||
    ''
  const activeLevel = previewLevel || savedLevel || 'Intermediate / 12th Class'
  const stream = onboardingDraft?.stream || backendProfile?.education?.stream || ''
  const careerGoals =
    onboardingDraft?.careerGoals || backendProfile?.preferences?.careerGoals || ''

  const city = onboardingDraft?.city || backendProfile?.personal?.city || ''
  const district = onboardingDraft?.district || backendProfile?.personal?.district || ''
  const state = onboardingDraft?.state || backendProfile?.personal?.state || ''
  const locationText = [city, district, state].filter(Boolean).join(', ')

  const completion = onboardingDraft
    ? 100
    : (backendStudent?.profileCompletion ?? user?.profileCompletion ?? 40)
  const catalog = getCatalogForLevel(activeLevel)

  return (
    <DashboardLayout>
      <DashboardHeader
        firstName={firstName}
        educationLabel={catalog.badge}
        locationLabel={locationText}
        avatarUrl={user?.avatar || backendStudent?.avatar || ''}
      />

      {dashboardError && (
        <div className="mt-5">
          <ErrorMessage message={dashboardError} />
        </div>
      )}

      {!user?.onboardingCompleted && (
        <div className="mt-5">
          <InfoMessage
            message={
              <span>
                Your education profile is not saved to MongoDB yet. Complete{' '}
                <Link to="/student/onboarding" className="font-semibold text-[#1D63ED] underline">
                  Student Onboarding
                </Link>{' '}
                or switch levels below to inspect how each education track adapts.
              </span>
            }
          />
        </div>
      )}

      {/* Interactive Level Switcher for inspecting dynamic dashboards across stages */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Active Education Track: <strong className="text-[#0F1F40] dark:text-white">{activeLevel}</strong>
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PREVIEW_LEVELS.map((level) => {
            const active = activeLevel === level
            return (
              <button
                key={level}
                type="button"
                onClick={() => dispatch(setPreviewEducationLevel(level))}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#1D63ED] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-[#1D63ED] dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {level === 'Intermediate / 12th Class' ? 'Intermediate (12th)' : level}
              </button>
            )
          })}
        </div>
      </div>

      <WelcomeSection
        completion={completion}
        educationLevel={activeLevel}
        stream={stream}
        locationText={locationText}
        careerGoals={careerGoals}
      />

      <QuickStats levelConfig={catalog} />

      <CourseSection courses={catalog.courses} levelLabel={activeLevel} />

      <SubjectSection subjects={catalog.subjects} levelLabel={activeLevel} />

      <StudyMaterialSection
        materials={catalog.studyMaterials}
        studyPlan={catalog.studyPlan}
        levelLabel={activeLevel}
      />

      <CollegeSection
        colleges={catalog.colleges}
        locationText={locationText}
        levelLabel={activeLevel}
      />

      <EntranceExamSection exams={catalog.entranceExams} levelLabel={activeLevel} />

      <CareerSection careers={catalog.careers} levelLabel={activeLevel} />
    </DashboardLayout>
  )
}

export default StudentDashboard
