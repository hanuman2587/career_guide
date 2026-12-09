import { Layers } from 'lucide-react'

/**
 * Displays subject-wise syllabus & focus areas for the student's current education level.
 */
function SubjectSection({ subjects = [], levelLabel }) {
  return (
    <section className="mt-8">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0F1F40]">
          Core Subjects &amp; Syllabus Focus ({levelLabel})
        </h2>
        <p className="text-xs text-slate-500">
          Key topics prioritized for your current academic stage.
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <div
            key={subject.name}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Layers className="h-4 w-4" />
            </span>
            <h3 className="mt-3 font-display text-sm font-bold text-[#0F1F40]">{subject.name}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{subject.focus}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SubjectSection
