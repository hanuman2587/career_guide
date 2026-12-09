import api from './api'

/**
 * Student profile and onboarding API service.
 */
export const studentService = {
  async getDashboard() {
    const response = await api.get('/students/dashboard')
    return response.data
  },

  async getProfile() {
    const response = await api.get('/students/profile')
    return response.data
  },

  async saveOnboarding(payload) {
    const response = await api.put('/students/onboarding', payload)
    return response.data
  },

  async updateProfile(payload) {
    const response = await api.put('/students/profile', payload)
    return response.data
  },

  async uploadProfilePhoto(file) {
    const formData = new FormData()
    formData.append('photo', file)
    const response = await api.post('/students/profile/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data
  },

  async removeProfilePhoto() {
    const response = await api.delete('/students/profile/photo')
    return response.data
  },
}
