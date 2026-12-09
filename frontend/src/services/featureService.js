import api from './api'

export const featureService = {
  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  },
  async resetPassword(payload) {
    const response = await api.post('/auth/reset-password', payload)
    return response.data
  },

  async getSavedItems(type) {
    const response = await api.get('/saved-items', { params: type ? { type } : {} })
    return response.data
  },
  async saveItem(payload) {
    const response = await api.post('/saved-items', payload)
    return response.data
  },
  async removeSavedItem(id) {
    const response = await api.delete(`/saved-items/${id}`)
    return response.data
  },

  async getApplications() {
    const response = await api.get('/applications')
    return response.data
  },
  async createApplication(payload) {
    const response = await api.post('/applications', payload)
    return response.data
  },
  async updateApplication(id, payload) {
    const response = await api.put(`/applications/${id}`, payload)
    return response.data
  },
  async deleteApplication(id) {
    const response = await api.delete(`/applications/${id}`)
    return response.data
  },

  async saveLearningProgress(courseKey, completedTopics) {
    const response = await api.put('/students/learning-progress', {
      courseKey,
      completedTopics,
    })
    return response.data
  },

  async sendAiChat(message, sessionId) {
    const response = await api.post('/ai/chat', { message, sessionId })
    return response.data
  },
  async getAiHistory() {
    const response = await api.get('/ai/history')
    return response.data
  },
  async deleteAiSession(id) {
    const response = await api.delete(`/ai/history/${id}`)
    return response.data
  },

  async getAdminStats() {
    const response = await api.get('/admin/stats')
    return response.data
  },
  async getAdminStudents(search = '') {
    const response = await api.get('/admin/students', { params: { search } })
    return response.data
  },
  async toggleStudentStatus(id, isActive) {
    const response = await api.patch(`/admin/students/${id}/status`, { isActive })
    return response.data
  },
  async getContactMessages() {
    const response = await api.get('/contact')
    return response.data
  },
  async getSiteContent() {
    const response = await api.get('/admin/content')
    return response.data
  },
  async updateSiteContent(payload) {
    const response = await api.put('/admin/content', payload)
    return response.data
  },
}
