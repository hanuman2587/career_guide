import express from 'express'
import rateLimit from 'express-rate-limit'
import { getContactMessages, submitContactMessage } from '../controllers/contactController.js'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many contact submissions. Please wait a few minutes and try again.' },
})

router.post('/', contactLimiter, submitContactMessage)
router.get('/', protect, authorizeRoles('admin'), getContactMessages)

export default router
