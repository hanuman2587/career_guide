import mongoose from 'mongoose'

const careerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    educationLevels: { type: [String], default: [] },
    description: { type: String, required: true, trim: true },
    requiredQualification: { type: String, required: true, trim: true },
    eligibility: { type: String, required: true, trim: true },
    technicalSkills: { type: [String], default: [] },
    softSkills: { type: [String], default: [] },
    recommendedCourses: { type: [String], default: [] },
    entranceExams: { type: [String], default: [] },
    jobRoles: { type: [String], default: [] },
    salaryContext: { type: String, required: true, trim: true },
    careerGrowth: { type: String, required: true, trim: true },
    learningRoadmap: { type: [String], default: [] },
  },
  { timestamps: true },
)

const Career = mongoose.model('Career', careerSchema)
export default Career
