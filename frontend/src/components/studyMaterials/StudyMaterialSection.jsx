import { CalendarCheck2, FileText } from 'lucide-react'

/**
 * Study resources, mock tests, and daily/weekly study plan tailored to the active education level.
 */
function StudyMaterialSection({ materials = [], studyPlan = [], levelLabel }) {
  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-12">
      {/* Study Materials */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7">
        <h2 className="font-display text-lg font-bold text-[#0F1F40]">
          Study Resources ({levelLabel})
        </h2>
        <p className="text-xs text-slate-500">
          Notes, syllabus guides, practice banks, and mock tests for your level.
        </p>

        <div className="mt-4 space-y-3">
          {materials.map((item) => (
            <div
              key={item.title}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D63ED]">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F1F40]">{item.title}</h3>
                  <p className="text-xs text-slate-500">{item.type}</p>
                </div>
              </div>
              <span className="rounded-full border border-blue-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1D63ED]">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Daily & Weekly Study Plan */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-5">
        <div className="flex items-center gap-2">
          <CalendarCheck2 className="h-5 w-5 text-emerald-600" />
          <h2 className="font-display text-lg font-bold text-[#0F1F40]">Recommended Study Plan</h2>
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          Structured daily routine built for {levelLabel}.
        </p>

        <ul className="mt-4 space-y-2.5">
          {studyPlan.map((step) => (
            <li
              key={step}
              className="rounded-xl border border-emerald-100 bg-emerald-50/50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700"
            >
              {step}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default StudyMaterialSection
