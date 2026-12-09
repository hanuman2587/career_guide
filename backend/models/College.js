import mongoose from 'mongoose'

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    state: { type: String, required: true, trim: true, index: true },
    type: {
      type: String,
      enum: ['IIT', 'NIT', 'IIIT', 'Government', 'Private', 'University'],
      required: true,
      index: true,
    },
    establishedYear: { type: Number },
    branches: { type: [String], default: [] },
    eligibility: { type: String, required: true, trim: true },
    admissionProcess: { type: String, required: true, trim: true },
    entranceExams: { type: [String], default: [] },
    approxFee: { type: String, required: true, trim: true },
    hostelAvailable: { type: Boolean, default: true },
    hostelDetails: { type: String, default: 'Refer official campus hostel notification for current charges.' },
    scholarships: { type: String, default: 'State / Central merit and fee reimbursement schemes where eligible.' },
    facilities: { type: [String], default: ['Library', 'Computing Labs', 'Wi-Fi Campus', 'Sports'] },
    internshipInfo: { type: String, default: 'Industry internships facilitated via Training & Placement Cell.' },
    placementSummary: { type: String, default: 'Refer to official institute placement cell report.' },
    averagePackage: { type: String, default: 'Refer official placement report' },
    highestPackage: { type: String, default: 'Refer official placement report' },
    recruitingCompanies: { type: [String], default: [] },
    placementYear: { type: String, default: 'Verify latest cycle on official portal' },
    officialWebsite: { type: String, required: true, trim: true },
    applicationLink: { type: String, default: '' },
    contactInfo: { type: String, default: 'Available on official institute website' },
    dataSource: { type: String, default: 'Official Institute Website / Public Disclosures' },
    isTelanganaTop: { type: Boolean, default: false, index: true },
    educationLevels: { type: [String], default: ['Intermediate', 'B.Tech'] },
    branchPlacements: {
      type: [
        {
          branch: String,
          year: { type: String, default: '2024-25 (SAMPLE/DEMO)' },
          eligible: { type: Number, default: 120 },
          placed: { type: Number, default: 96 },
          percentage: { type: String, default: '80%' },
          highestPackage: { type: String, default: '18 LPA' },
          averagePackage: { type: String, default: '6.2 LPA' },
          recruiters: { type: [String], default: ['TCS', 'Infosys', 'Accenture', 'Cognizant'] },
          isSample: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    branchFees: {
      type: [
        {
          branch: String,
          tuitionFee: { type: String, default: '₹1,15,000 / year (SAMPLE)' },
          otherFees: { type: String, default: '₹15,000 / year (SAMPLE)' },
          isSample: { type: Boolean, default: true },
        },
      ],
      default: [],
    },
    faqs: {
      type: [
        {
          question: String,
          answer: String,
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
)

const College = mongoose.model('College', collegeSchema)
export default College
