import { BookOpen, Clock, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Displays courses dynamically tailored to the student's active education level.
 */
function CourseSection({ courses = [], levelLabel }) {
  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F1F40]">
            Recommended Courses after {levelLabel}
          </h2>
          <p className="text-xs text-slate-500">
            Eligible paths and specializations based on your current education level.
          </p>
        </div>
        <Link
          to="/student/courses"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D63ED] hover:underline"
        >
          Explore All <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <div
            key={course.title}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-[#1D63ED]">
                <BookOpen className="h-3.5 w-3.5" />
                {course.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {course.duration}
              </span>
            </div>

            <h3 className="mt-3 font-display text-base font-bold text-[#0F1F40]">{course.title}</h3>
            <p className="mt-1.5 text-xs text-slate-600">
              <strong className="text-slate-700">Eligibility:</strong> {course.eligibility}
            </p>
            <p className="mt-1.5 text-xs text-slate-600">
              <strong className="text-slate-700">Leads to:</strong> {course.outcome}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CourseSection
