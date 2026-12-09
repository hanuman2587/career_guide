import { INTEREST_OPTIONS } from '../../utils/educationCatalog'

/**
 * Multi-select interests and career goals step for StudentOnboarding.
 */
function InterestSelection({
  selectedInterests,
  onToggleInterest,
  careerGoals,
  onCareerGoalsChange,
  interestsError,
  goalsError,
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-lg font-bold text-[#0F1F40]">
          Interests &amp; Career Goals <span className="text-red-500">*</span>
        </h2>
        <p className="mt-0.5 text-xs text-slate-600">
          Select one or more areas you want to explore.
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((interest) => {
            const active = selectedInterests.includes(interest)
            return (
              <button
                key={interest}
                type="button"
                onClick={() => onToggleInterest(interest)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#1D63ED] bg-[#1D63ED] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50/60'
                }`}
              >
                {interest}
              </button>
            )
          })}
        </div>
        {interestsError && <p className="mt-1.5 text-xs font-medium text-red-600">{interestsError}</p>}
      </div>

      <div>
        <label htmlFor="career-goals" className="block text-xs font-semibold text-slate-700">
          Career Goals <span className="text-red-500">*</span>
        </label>
        <textarea
          id="career-goals"
          name="careerGoals"
          rows={3}
          value={careerGoals}
          onChange={onCareerGoalsChange}
          placeholder="e.g., Become a Software Engineer after B.Tech, or prepare for NEET / Government exams"
          className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
            goalsError
              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
              : 'border-slate-200 focus:border-[#1D63ED] focus:ring-blue-500/20'
          }`}
        />
        {goalsError && <p className="mt-1 text-xs font-medium text-red-600">{goalsError}</p>}
      </div>
    </div>
  )
}

export default InterestSelection
