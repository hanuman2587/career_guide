import { Award } from 'lucide-react'

/**
 * Entrance examinations and scholarship guidance tailored to the active education level.
 */
function EntranceExamSection({ exams = [], levelLabel }) {
  return (
    <section className="mt-8">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0F1F40]">
          Relevant Entrance Exams &amp; Scholarships ({levelLabel})
        </h2>
        <p className="text-xs text-slate-500">
          Always check the official conducting body portal for the latest exam dates and notifications.
        </p>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {exams.map((exam) => (
          <div
            key={exam.name}
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0F1F40]">{exam.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{exam.purpose}</p>
              <p className="mt-1.5 text-[11px] font-medium text-slate-500">
                Eligibility: {exam.eligibility}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default EntranceExamSection
