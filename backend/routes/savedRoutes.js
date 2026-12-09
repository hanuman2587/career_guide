import express from 'express'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'
import SavedItem from '../models/SavedItem.js'

const router = express.Router()

router.use(protect)

router.get('/', async (req, res, next) => {
  try {
    const filter = { user: req.user._id }
    if (req.query.type) filter.itemType = req.query.type
    const items = await SavedItem.find(filter).sort({ createdAt: -1 })
    res.status(200).json({ count: items.length, items })
  } catch (error) {
    next(error)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { itemType, itemId, title, subtitle = '', meta = '' } = req.body
    if (!['college', 'career', 'course'].includes(itemType) || !itemId || !title) {
      return res.status(400).json({ message: 'itemType, itemId, and title are required.' })
    }

    const item = await SavedItem.findOneAndUpdate(
      { user: req.user._id, itemType, itemId: String(itemId) },
      { $set: { title: title.trim(), subtitle: subtitle.trim(), meta: meta.trim() } },
      { new: true, upsert: true, runValidators: true },
    )
    res.status(201).json({ message: 'Item saved.', item })
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await SavedItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    })
    if (!deleted) return res.status(404).json({ message: 'Saved item not found.' })
    res.status(200).json({ message: 'Removed from saved items.' })
  } catch (error) {
    next(error)
  }
})

export default router
