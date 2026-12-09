import express from 'express'
import {
  chatWithAssistant,
  deleteChatHistory,
  getChatHistory,
} from '../controllers/aiController.js'
import { protect } from '../middleware/authMiddleware.js'
import RevokedToken from '../models/RevokedToken.js'
import User from '../models/User.js'
import { hashToken, verifyToken } from '../utils/token.js'

const router = express.Router()

async function optionalAuth(req, _res, next) {
  try {
    const header = req.headers.authorization || ''
    if (!header.startsWith('Bearer ')) return next()
    const token = header.slice(7).trim()
    if (!token) return next()
    const decoded = verifyToken(token)
    const revoked = await RevokedToken.exists({ tokenHash: hashToken(token) })
    if (revoked) return next()
    const user = await User.findById(decoded.id)
    if (user?.isActive) req.user = user
  } catch {
    // Public visitors can still use the AI Career Assistant without a session.
  }
  next()
}

router.post('/chat', optionalAuth, chatWithAssistant)
router.get('/history', protect, getChatHistory)
router.delete('/history/:id', protect, deleteChatHistory)

export default router
