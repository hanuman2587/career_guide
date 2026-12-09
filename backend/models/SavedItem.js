import mongoose from 'mongoose'

const savedItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    itemType: {
      type: String,
      enum: ['college', 'career', 'course'],
      required: true,
    },
    itemId: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    meta: { type: String, default: '', trim: true },
  },
  { timestamps: true },
)

savedItemSchema.index({ user: 1, itemType: 1, itemId: 1 }, { unique: true })

const SavedItem = mongoose.model('SavedItem', savedItemSchema)
export default SavedItem
