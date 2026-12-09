import api from './api'

export const catalogService = {
  async getCourses(params = {}) {
    const response = await api.get('/courses', { params })
    return response.data
  },
  async getCourseById(id) {
    const response = await api.get(`/courses/${id}`)
    return response.data
  },
  async createCourse(payload) {
    const response = await api.post('/courses', payload)
    return response.data
  },
  async deleteCourse(id) {
    const response = await api.delete(`/courses/${id}`)
    return response.data
  },

  async getColleges(params = {}) {
    const response = await api.get('/colleges', { params })
    return response.data
  },
  async getCollegeById(id) {
    const response = await api.get(`/colleges/${id}`)
    return response.data
  },
  async createCollege(payload) {
    const response = await api.post('/colleges', payload)
    return response.data
  },
  async deleteCollege(id) {
    const response = await api.delete(`/colleges/${id}`)
    return response.data
  },

  async getCareers(params = {}) {
    const response = await api.get('/careers', { params })
    return response.data
  },
  async createCareer(payload) {
    const response = await api.post('/careers', payload)
    return response.data
  },
  async deleteCareer(id) {
    const response = await api.delete(`/careers/${id}`)
    return response.data
  },

  async getExams(params = {}) {
    const response = await api.get('/exams', { params })
    return response.data
  },
  async createExam(payload) {
    const response = await api.post('/exams', payload)
    return response.data
  },
  async deleteExam(id) {
    const response = await api.delete(`/exams/${id}`)
    return response.data
  },
}
