import mongoose from 'mongoose'

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    firstName: { type: String, trim: true, default: '' },
    middleName: { type: String, trim: true, default: '' },
    lastName: { type: String, trim: true, default: '' },
    preferredLanguage: { type: String, trim: true, default: 'English' },
    personal: {
      age: { type: Number, min: 10, max: 99 },
      country: { type: String, trim: true, default: 'India' },
      state: { type: String, trim: true, default: '' },
      district: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
    },
    education: {
      currentQualification: { type: String, trim: true, default: '' },
      currentCourse: { type: String, trim: true, default: '' },
      boardOrUniversity: { type: String, trim: true, default: '' },
      collegeOrUniversity: { type: String, trim: true, default: '' },
      stream: { type: String, trim: true, default: '' },
      passingYear: { type: Number },
      percentage: { type: Number, min: 0, max: 100 },
    },
    interests: {
      type: [String],
      default: [],
    },
    preferences: {
      preferredLocation: { type: String, trim: true, default: '' },
      preferredState: { type: String, trim: true, default: '' },
      preferredCity: { type: String, trim: true, default: '' },
      budget: { type: String, trim: true, default: '' },
      preferredDuration: { type: String, trim: true, default: '' },
      careerGoals: { type: String, trim: true, default: '' },
    },
    learningProgress: [
      {
        courseKey: { type: String, required: true, trim: true },
        completedTopics: { type: [String], default: [] },
      },
    ],
    settings: {
      notifications: {
        courseUpdates: { type: Boolean, default: true },
        collegeUpdates: { type: Boolean, default: true },
        applicationAlerts: { type: Boolean, default: true },
        careerRecommendations: { type: Boolean, default: true },
        announcements: { type: Boolean, default: true },
      },
      language: { type: String, enum: ['English', 'Telugu'], default: 'English' },
      region: { type: String, default: 'Telangana, India' },
      aiPreferences: {
        responseLanguage: { type: String, enum: ['English', 'Telugu'], default: 'English' },
        personalizedContext: { type: Boolean, default: true },
        saveHistory: { type: Boolean, default: true },
      },
    },
  },
  { timestamps: true },
)

const StudentProfile = mongoose.model('StudentProfile', studentProfileSchema)
export default StudentProfile
