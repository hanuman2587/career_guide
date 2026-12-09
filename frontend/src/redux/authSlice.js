import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getStoredToken, getStoredUser } from '../services/api'
import { authService } from '../services/authService'

function persistSession(token, user, rememberMe = false) {
  localStorage.removeItem('scg_token')
  localStorage.removeItem('scg_user')
  sessionStorage.removeItem('scg_token')
  sessionStorage.removeItem('scg_user')

  const storage = rememberMe ? localStorage : sessionStorage
  storage.setItem('scg_token', token)
  storage.setItem('scg_user', JSON.stringify(user))
}

function removePersistedSession() {
  localStorage.removeItem('scg_token')
  localStorage.removeItem('scg_user')
  sessionStorage.removeItem('scg_token')
  sessionStorage.removeItem('scg_user')
}

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (payload, { rejectWithValue }) => {
    try {
      const data = await authService.register(payload)
      return data
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.code === 'ERR_NETWORK'
          ? 'Unable to connect to the authentication server. Ensure the backend API is running.'
          : 'Registration failed. Please review your details and try again.')
      return rejectWithValue(message)
    }
  },
)

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password, rememberMe }, { rejectWithValue }) => {
    try {
      const data = await authService.login({ email, password, rememberMe })
      return { data, rememberMe }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.code === 'ERR_NETWORK'
          ? 'Unable to connect to the authentication server. Ensure the backend API is running.'
          : 'Invalid email or password. Please try again.')
      return rejectWithValue(message)
    }
  },
)

export const googleLoginUser = createAsyncThunk(
  'auth/googleLoginUser',
  async (credential, { rejectWithValue }) => {
    try {
      const data = await authService.googleLogin(credential)
      return data
    } catch (error) {
      const message =
        error.response?.data?.message ||
        (error.code === 'ERR_NETWORK'
          ? 'Unable to connect to the authentication server. Ensure the backend API is running.'
          : 'Google authentication failed. Please try again.')
      return rejectWithValue(message)
    }
  },
)

export const fetchCurrentUser = createAsyncThunk(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const data = await authService.getCurrentUser()
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Session expired.')
    }
  },
)

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  try {
    await authService.logout()
  } catch {
    // Even if network/token already expired, client session must still clear cleanly.
  }
})

const initialState = {
  user: getStoredUser(),
  token: getStoredToken(),
  loading: false,
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null
    },
    setAuthUser: (state, action) => {
      state.user = action.payload
      const useLocal = Boolean(localStorage.getItem('scg_token'))
      const storage = useLocal ? localStorage : sessionStorage
      if (action.payload) {
        storage.setItem('scg_user', JSON.stringify(action.payload))
      }
    },
    clearSession: (state) => {
      state.user = null
      state.token = null
      state.error = null
      removePersistedSession()
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        persistSession(action.payload.token, action.payload.user, false)
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Registration failed.'
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        const { data, rememberMe } = action.payload
        state.user = data.user
        state.token = data.token
        persistSession(data.token, data.user, rememberMe)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Login failed.'
      })
      .addCase(googleLoginUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(googleLoginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        persistSession(action.payload.token, action.payload.user, true)
      })
      .addCase(googleLoginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || 'Google authentication failed.'
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload.user
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null
        state.token = null
        removePersistedSession()
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.error = null
        removePersistedSession()
      })
  },
})

export const { clearAuthError, clearSession, setAuthUser, setAuthUser: updateAuthenticatedUser } = authSlice.actions
export default authSlice.reducer
