import express from 'express'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'
import Application from '../models/Application.js'

const router = express.Router()

router.use(protect)

router.get('/', async (req, res, next) => {
  try {
    const applications = await Application.find({ user: req.user._id }).sort({ updatedAt: -1 })
    res.status(200).json({ count: applications.length, applications })
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { collegeName, collegeId = '', course, status = 'Interested', notes = '' } = req.body
    if (!collegeName?.trim() || !course?.trim()) {
      return res.status(400).json({ message: 'College name and course are required.' })
    }
    const application = await Application.create({
      user: req.user._id,
      collegeName: collegeName.trim(),
      collegeId: String(collegeId),
      course: course.trim(),
      status,
      notes: notes.trim(),
    })
    res.status(201).json({ message: 'Application added to tracker.', application })
  } catch (error) {
    next(error)
  }
})

router.put('/:id', async (req, res, next) => {
  try {
    const updates = {}
    if (req.body.status) updates.status = req.body.status
    if (req.body.course) updates.course = req.body.course.trim()
    if (req.body.notes !== undefined) updates.notes = req.body.notes.trim()

    const application = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: updates },
      { new: true, runValidators: true },
    )
    if (!application) return res.status(404).json({ message: 'Application not found.' })
    res.status(200).json({ message: 'Application updated.', application })
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    })
    if (!deleted) return res.status(404).json({ message: 'Application not found.' })
    res.status(200).json({ message: 'Application removed.' })
  } catch (error) {
    next(error)
  }
})

export default router
