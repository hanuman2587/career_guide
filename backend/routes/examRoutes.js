import express from 'express'
import {
  createExam,
  deleteExam,
  getExamById,
  getExams,
  updateExam,
} from '../controllers/examController.js'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getExams)
router.get('/:id', getExamById)
router.post('/', protect, authorizeRoles('admin'), createExam)
router.put('/:id', protect, authorizeRoles('admin'), updateExam)
router.delete('/:id', protect, authorizeRoles('admin'), deleteExam)

export default router
