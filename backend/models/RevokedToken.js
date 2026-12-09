import mongoose from 'mongoose'

/**
 * Tracks logged-out JWT tokens until their natural expiration so server-side logout
 * prevents further reuse of old tokens.
 */
const revokedTokenSchema = new mongoose.Schema({
  tokenHash: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 },
  },
})

const RevokedToken = mongoose.model('RevokedToken', revokedTokenSchema)
export default RevokedToken
