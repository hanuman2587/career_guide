import { MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../common/Button'

/**
 * Profile completion & active education summary card matching Screen 3.
 */
function WelcomeSection({
  completion = 40,
  educationLevel,
  stream,
  locationText,
  careerGoals,
}) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-[240px] flex-1">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Profile Completion</span>
            <span className="font-display text-2xl font-extrabold text-[#0F1F40] dark:text-white">
              {completion}%
            </span>
          </div>

          <div className="mt-3 h-2.5 w-full max-w-xl overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            {educationLevel && (
              <span>
                <strong className="text-[#0F1F40] dark:text-white">Level:</strong> {educationLevel}
                {stream ? ` (${stream})` : ''}
              </span>
            )}
            {locationText && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#1D63ED] dark:text-blue-400" />
                {locationText}
              </span>
            )}
            {careerGoals && (
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Goal: {careerGoals}
              </span>
            )}
          </div>
        </div>

        <Link to="/student/profile">
          <Button variant="primary">
            {completion >= 100 ? 'Edit Profile' : 'Complete Profile'}
          </Button>
        </Link>
      </div>
    </section>
  )
}

export default WelcomeSection
