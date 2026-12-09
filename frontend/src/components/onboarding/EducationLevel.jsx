import { CheckCircle2, GraduationCap } from 'lucide-react'
import { EDUCATION_LEVELS } from '../../utils/educationCatalog'

/**
 * Interactive education-level selector cards for StudentOnboarding.
 */
function EducationLevel({ selectedLevel, onSelect, error }) {
  return (
    <div className="space-y-3">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0F1F40]">
          Current Education Level <span className="text-red-500">*</span>
        </h2>
        <p className="mt-0.5 text-xs text-slate-600">
          Your dashboard, courses, study resources, exams, and colleges adapt to this selection.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {EDUCATION_LEVELS.map((level) => {
          const isSelected = selectedLevel === level.id
          return (
            <button
              key={level.id}
              type="button"
              onClick={() => onSelect(level.id)}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition ${
                isSelected
                  ? 'border-[#1D63ED] bg-blue-50/70 ring-2 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50/70'
              }`}
            >
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  isSelected ? 'bg-[#1D63ED] text-white' : 'bg-blue-50 text-[#1D63ED]'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#0F1F40]">
                    {level.label}
                  </span>
                  {isSelected && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63ED]" />}
                </div>
                <p className="text-[11px] font-medium text-[#1D63ED]">{level.subtitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{level.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}

export default EducationLevel
