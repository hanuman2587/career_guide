import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Course', 'College', 'Application', 'Career', 'Announcement'],
      default: 'Announcement',
    },
    targetEducationLevel: { type: String, default: 'All' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
)

const Notification = mongoose.model('Notification', notificationSchema)
export default Notification
