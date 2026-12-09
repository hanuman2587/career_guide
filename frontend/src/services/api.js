import axios from 'axios'

/**
 * Shared Axios HTTP client configured for the Study Career Guide backend API.
 * Automatically attaches the stored JWT Bearer token on authenticated requests.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://career-guide-7bp1.onrender.com/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export function getStoredToken() {
  try {
    return localStorage.getItem('scg_token') || sessionStorage.getItem('scg_token')
  } catch {
    return null
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem('scg_user') || sessionStorage.getItem('scg_user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

api.interceptors.request.use(
  (config) => {
    const token = getStoredToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

export default api
