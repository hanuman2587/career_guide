import { useSelector } from 'react-redux'
import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from '../components/dashboard/DashboardLayout'
import StudyMaterialSection from '../components/studyMaterials/StudyMaterialSection'
import SubjectSection from '../components/subjects/SubjectSection'
import AboutPage from '../pages/About/AboutPage'
import AiAssistantPage from '../pages/AI/AiAssistantPage'
import ForgotPasswordPage from '../pages/Auth/ForgotPasswordPage'
import LoginPage from '../pages/Auth/LoginPage'
import RegisterPage from '../pages/Auth/RegisterPage'
import ResetPasswordPage from '../pages/Auth/ResetPasswordPage'
import CareersPage from '../pages/Careers/CareersPage'
import CollegeComparePage from '../pages/Colleges/CollegeComparePage'
import CollegeDetailsPage from '../pages/Colleges/CollegeDetailsPage'
import CollegesPage from '../pages/Colleges/CollegesPage'
import ContactPage from '../pages/Contact/ContactPage'
import CourseDetailsPage from '../pages/Courses/CourseDetailsPage'
import CoursesPage from '../pages/Courses/CoursesPage'
import ExamsPage from '../pages/Education/ExamsPage'
import EducationExplorerPage from '../pages/Home/EducationExplorerPage'
import HomePage from '../pages/Home/HomePage'
import ApplicationsPage from '../pages/Student/ApplicationsPage'
import SavedAndTrackPage from '../pages/Student/SavedAndTrackPage'
import StudentDashboard from '../pages/Student/StudentDashboard'
import StudentOnboardingPage from '../pages/Student/StudentOnboardingPage'
import SettingsPage from '../pages/Student/SettingsPage'
import StudentProfilePage from '../pages/Student/StudentProfilePage'
import { getCatalogForLevel } from '../utils/educationCatalog'
import ProtectedRoute from './ProtectedRoute'

function StudentResourcesView() {
  const { onboardingDraft, previewLevel } = useSelector((state) => state.student)
  const level = previewLevel || onboardingDraft?.educationLevel || 'Intermediate / 12th Class'
  const catalog = getCatalogForLevel(level)

  return (
    <DashboardLayout>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-[#0F1F40] dark:text-white">
          Study Resources &amp; General Learning Outline ({level})
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          General learning outline — always verify exact chapter lists on your official board or university website.
        </p>
      </div>
      <SubjectSection subjects={catalog.subjects} levelLabel={level} />
      <StudyMaterialSection
        materials={catalog.studyMaterials}
        studyPlan={catalog.studyPlan}
        levelLabel={level}
      />
    </DashboardLayout>
  )
}

/**
 * Application route registry with public catalog routes and protected student/admin guards.
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/education" element={<EducationExplorerPage />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/courses/:slug" element={<CourseDetailsPage />} />
      <Route path="/colleges" element={<CollegesPage />} />
      <Route path="/colleges/:id" element={<CollegeDetailsPage />} />
      <Route path="/compare" element={<CollegeComparePage />} />
      <Route path="/careers" element={<CareersPage />} />
      <Route path="/exams" element={<ExamsPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/dashboard" element={<Navigate to="/student/dashboard" replace />} />

      {/* Protected Student Routes */}
      <Route element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route path="/student/onboarding" element={<StudentOnboardingPage />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/education" element={<EducationExplorerPage />} />
        <Route path="/student/resources" element={<StudentResourcesView />} />
        <Route path="/student/courses" element={<CoursesPage />} />
        <Route path="/student/courses/:slug" element={<CourseDetailsPage />} />
        <Route path="/student/colleges" element={<CollegesPage />} />
        <Route path="/student/colleges/:id" element={<CollegeDetailsPage />} />
        <Route path="/student/compare" element={<CollegeComparePage />} />
        <Route path="/student/careers" element={<CareersPage />} />
        <Route path="/student/exams" element={<ExamsPage />} />
        <Route path="/student/ai-assistant" element={<AiAssistantPage />} />
        <Route path="/student/saved" element={<SavedAndTrackPage initialTab="colleges" />} />
        <Route path="/student/applications" element={<ApplicationsPage />} />
        <Route path="/student/profile" element={<StudentProfilePage />} />
        <Route path="/student/settings" element={<SettingsPage />} />
        <Route path="/student/*" element={<Navigate to="/student/dashboard" replace />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
