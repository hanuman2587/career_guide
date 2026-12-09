import express from 'express'
import {
  createCollege,
  deleteCollege,
  getCollegeById,
  getColleges,
  updateCollege,
} from '../controllers/collegeController.js'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getColleges)
router.get('/:id', getCollegeById)
router.post('/', protect, authorizeRoles('admin'), createCollege)
router.put('/:id', protect, authorizeRoles('admin'), updateCollege)
router.delete('/:id', protect, authorizeRoles('admin'), deleteCollege)

export default router
