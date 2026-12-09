import mongoose from 'mongoose'

const chatHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, default: 'Career Guidance Session', trim: true },
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant'], required: true },
        content: { type: String, required: true },
        sources: { type: [String], default: [] },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
)

const ChatHistory = mongoose.model('ChatHistory', chatHistorySchema)
export default ChatHistory
