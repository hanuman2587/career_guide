import express from 'express'
import {
  createCareer,
  deleteCareer,
  getCareerById,
  getCareers,
  updateCareer,
} from '../controllers/careerController.js'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getCareers)
router.get('/:id', getCareerById)
router.post('/', protect, authorizeRoles('admin'), createCareer)
router.put('/:id', protect, authorizeRoles('admin'), updateCareer)
router.delete('/:id', protect, authorizeRoles('admin'), deleteCareer)

export default router
