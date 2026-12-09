import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    collegeName: { type: String, required: true, trim: true },
    collegeId: { type: String, default: '', trim: true },
    course: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Interested', 'Preparing', 'Applied', 'Under Review', 'Accepted', 'Rejected'],
      default: 'Interested',
    },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, default: '', trim: true },
  },
  { timestamps: true },
)

const Application = mongoose.model('Application', applicationSchema)
export default Application
