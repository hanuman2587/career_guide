import express from 'express'
import {
  createCourse,
  deleteCourse,
  getCourseById,
  getCourses,
  updateCourse,
} from '../controllers/courseController.js'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getCourses)
router.get('/:id', getCourseById)
router.post('/', protect, authorizeRoles('admin'), createCourse)
router.put('/:id', protect, authorizeRoles('admin'), updateCourse)
router.delete('/:id', protect, authorizeRoles('admin'), deleteCourse)

export default router
