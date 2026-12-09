import { ArrowRight, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Career path suggestions tailored to the active education level.
 */
function CareerSection({ careers = [], levelLabel }) {
  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F1F40]">
            Career Pathways from {levelLabel}
          </h2>
          <p className="text-xs text-slate-500">
            Long-term and immediate career opportunities aligned to your educational stage.
          </p>
        </div>
        <Link
          to="/student/careers"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D63ED] hover:underline"
        >
          Explore Careers <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {careers.map((career) => (
          <div
            key={career.title}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#1D63ED]">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="mt-3 font-display text-sm font-bold text-[#0F1F40]">{career.title}</h3>
            <p className="mt-1.5 text-xs text-slate-600">{career.context}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CareerSection
