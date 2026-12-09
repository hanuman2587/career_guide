import { ArrowRight, Building2, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Location-aware college & institution recommendations tailored to the active education level.
 */
function CollegeSection({ colleges = [], locationText, levelLabel }) {
  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F1F40]">
            Colleges &amp; Institutions for {levelLabel}
          </h2>
          <p className="text-xs text-slate-500">
            {locationText
              ? `Institution categories matched to ${locationText} (verify official portals for current fees & intake).`
              : 'Institution categories aligned to your education level (set your district/city in onboarding for local filtering).'}
          </p>
        </div>
        <Link
          to="/student/colleges"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D63ED] hover:underline"
        >
          Find Colleges <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {colleges.map((college) => (
          <div
            key={college.name}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D63ED]">
                <Building2 className="h-4 w-4" />
                <span>{college.type}</span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-bold text-[#0F1F40]">
                {college.name}
              </h3>
              <p className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                {locationText ? `Near ${locationText}` : college.locationMatch}
              </p>
              <p className="mt-2.5 text-xs text-slate-600">
                <strong className="text-slate-700">Courses:</strong> {college.courses}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                <strong className="text-slate-700">Eligibility:</strong> {college.eligibility}
              </p>
            </div>
            <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
              {college.feeNote}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CollegeSection
