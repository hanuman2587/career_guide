import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  onboardingDraft: null,
  previewLevel: null,
}

const studentSlice = createSlice({
  name: 'student',
  initialState,
  reducers: {
    setOnboardingPreview: (state, action) => {
      state.onboardingDraft = action.payload
      state.previewLevel = action.payload?.educationLevel || null
    },
    setPreviewEducationLevel: (state, action) => {
      state.previewLevel = action.payload
    },
    clearStudentState: (state) => {
      state.onboardingDraft = null
      state.previewLevel = null
    },
  },
})

export const { setOnboardingPreview, setPreviewEducationLevel, clearStudentState } =
  studentSlice.actions
export default studentSlice.reducer
