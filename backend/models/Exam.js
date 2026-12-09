import mongoose from 'mongoose'

const examSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    conductingBody: { type: String, required: true, trim: true },
    educationLevel: { type: String, required: true, trim: true, index: true },
    eligibility: { type: String, required: true, trim: true },
    examPattern: { type: String, required: true, trim: true },
    syllabusSummary: { type: String, required: true, trim: true },
    subjects: { type: [String], default: [] },
    applicationProcess: { type: String, required: true, trim: true },
    importantDatesNote: {
      type: String,
      default: 'Refer to the official conducting body website for verified cycle dates.',
    },
    officialWebsite: { type: String, required: true, trim: true },
  },
  { timestamps: true },
)

const Exam = mongoose.model('Exam', examSchema)
export default Exam
