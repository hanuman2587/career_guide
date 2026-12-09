import { ArrowLeft, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar'

/**
 * Clean placeholder styled in the reference light-blue & navy theme for upcoming screens.
 */
function PhasePlaceholder({ title, description }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC]">
      <Navbar />
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1D63ED] uppercase">
          <Layers className="h-3.5 w-3.5" />
          Screen Under Construction
        </span>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0F1F40] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
          {description}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1D63ED] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1552CC]"
          >
            Go to Login (Screen 1)
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </main>
    </div>
  )
}

export default PhasePlaceholder
