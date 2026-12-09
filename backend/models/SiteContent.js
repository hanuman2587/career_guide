import mongoose from 'mongoose'

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'homepage' },
    announcement: {
      type: String,
      default: 'Explore 10th to Postgraduate learning paths, Telangana Top 20 colleges, and AI career guidance.',
    },
    heroTitle: {
      type: String,
      default: 'Discover Your Path. Design Your Future.',
    },
    heroSubtitle: {
      type: String,
      default:
        'Explore courses after 10th, Intermediate, Diploma, or Degree, compare colleges across India, and plan your career with structured, verified guidance.',
    },
  },
  { timestamps: true },
)

const SiteContent = mongoose.model('SiteContent', siteContentSchema)
export default SiteContent
