import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import studentReducer from './studentSlice'
import uiReducer from './uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    student: studentReducer,
    ui: uiReducer,
  },
})

export default store
