const ONBOARDING_TEXT_FIELDS = {
  firstName: { label: 'First name', maxLength: 80 },
  middleName: { label: 'Middle name', maxLength: 80, optional: true },
  lastName: { label: 'Last name', maxLength: 80 },
  educationLevel: { label: 'Education level', maxLength: 120 },
  currentCourse: { label: 'Current course', maxLength: 120 },
  stream: { label: 'Stream or specialization', maxLength: 120 },
  country: { label: 'Country', maxLength: 80 },
  state: { label: 'State', maxLength: 100 },
  district: { label: 'District', maxLength: 100 },
  city: { label: 'City', maxLength: 100 },
  preferredLocation: { label: 'Preferred study location', maxLength: 160 },
  careerGoals: { label: 'Career goals', maxLength: 1000 },
  preferredLanguage: { label: 'Preferred language', maxLength: 40, optional: true },
}

export function validateOnboardingInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return 'Onboarding details must be provided.'
  }

  for (const [field, { label, maxLength, optional }] of Object.entries(ONBOARDING_TEXT_FIELDS)) {
    const value = input[field]
    if (optional && (value === undefined || value === '')) continue
    if (typeof value !== 'string' || !value.trim()) {
      return `${label} is required.`
    }
    if (value.trim().length > maxLength) {
      return `${label} cannot exceed ${maxLength} characters.`
    }
  }

  if (!Array.isArray(input.interests) || input.interests.length === 0) {
    return 'Select at least one interest.'
  }
  if (input.interests.length > 10) {
    return 'Select no more than 10 interests.'
  }
  if (
    input.interests.some(
      (interest) => typeof interest !== 'string' || !interest.trim() || interest.trim().length > 100,
    )
  ) {
    return 'Each interest must be a non-empty value of at most 100 characters.'
  }

  return null
}
