import mongoose from 'mongoose'

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    duration: { type: String, required: true, trim: true },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true,
      index: true,
    },
    skillsCovered: { type: [String], default: [] },
    educationLevels: { type: [String], default: ['10th Standard', 'Intermediate', 'B.Tech'] },
    streams: { type: [String], default: ['MPC', 'BiPC', 'CSE', 'General'] },
    whyLearn: { type: String, default: '' },
    thumbnailUrl: { type: String, default: '' },
    prerequisites: { type: [String], default: [] },
    syllabus: {
      type: [
        {
          moduleTitle: String,
          topics: [String],
        },
      ],
      default: [],
    },
    roadmap: {
      type: [
        {
          stage: String,
          title: String,
          topics: [String],
          outcome: String,
        },
      ],
      default: [],
    },
    projects: { type: [String], default: [] },
    learningOutcomes: { type: [String], default: [] },
    careerOpportunities: { type: [String], default: [] },
    recommendedResources: { type: [String], default: [] },
    youtubeEnglish: {
      type: [
        {
          title: String,
          channel: String,
          url: String,
        },
      ],
      default: [],
    },
    youtubeTelugu: {
      type: [
        {
          title: String,
          channel: String,
          url: String,
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
)

const Course = mongoose.model('Course', courseSchema)
export default Course
