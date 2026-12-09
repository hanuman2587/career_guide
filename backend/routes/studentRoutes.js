import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import multer from 'multer'
import { authorizeRoles, protect } from '../middleware/authMiddleware.js'
import StudentProfile from '../models/StudentProfile.js'
import Notification from '../models/Notification.js'
import User from '../models/User.js'

const router = express.Router()
const backendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const avatarUploadDir = path.join(backendRoot, 'uploads', 'avatars')
fs.mkdirSync(avatarUploadDir, { recursive: true })

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, avatarUploadDir),
  filename: (req, file, cb) => {
    const ext = file.mimetype === 'image/png' ? '.png' : file.mimetype === 'image/webp' ? '.webp' : '.jpg'
    cb(null, `avatar-${req.user._id}-${Date.now()}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, and WEBP images are allowed.'))
    }
    cb(null, true)
  },
})

function formatUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile || '',
    avatar: user.avatar || '',
    authProvider: user.authProvider || 'email',
    role: user.role,
    onboardingCompleted: user.onboardingCompleted,
    profileCompletion: user.profileCompletion,
  }
}

function calculateCompletion(user, profile) {
  let score = 25 // Registered account
  if (user.fullName && profile?.personal?.state && profile?.personal?.city) score += 25
  if (profile?.education?.currentQualification && profile?.education?.stream) score += 25
  if ((profile?.interests?.length || 0) > 0 && profile?.preferences?.careerGoals) score += 25
  return Math.min(100, score)
}

router.use(protect)

router.get('/dashboard', async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id })
    res.status(200).json({
      student: {
        id: req.user._id,
        fullName: req.user.fullName,
        email: req.user.email,
        mobile: req.user.mobile || '',
        avatar: req.user.avatar || '',
        profileCompletion: req.user.profileCompletion,
        onboardingCompleted: req.user.onboardingCompleted,
        currentQualification: profile?.education?.currentQualification || 'Not set yet',
      },
      profile,
    })
  } catch (error) {
    next(error)
  }
})

router.get('/profile', async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id })
    res.status(200).json({ user: formatUser(req.user), profile })
  } catch (error) {
    next(error)
  }
})

router.put('/onboarding', async (req, res, next) => {
  try {
    const {
      firstName = '',
      middleName = '',
      lastName = '',
      educationLevel = '',
      currentCourse = '',
      stream = '',
      country = 'India',
      state = '',
      district = '',
      city = '',
      preferredLocation = '',
      interests = [],
      careerGoals = '',
      preferredLanguage = 'English',
    } = req.body

    if (!firstName.trim() || !lastName.trim() || !educationLevel.trim()) {
      return res.status(400).json({
        message: 'First name, last name, and current education level are required.',
      })
    }

    const fullName = [firstName, middleName, lastName]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(' ')

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        $set: {
          firstName: firstName.trim(),
          middleName: middleName.trim(),
          lastName: lastName.trim(),
          preferredLanguage: preferredLanguage.trim() || 'English',
          'personal.country': country.trim() || 'India',
          'personal.state': state.trim(),
          'personal.district': district.trim(),
          'personal.city': city.trim(),
          'education.currentQualification': educationLevel.trim(),
          'education.currentCourse': currentCourse.trim(),
          'education.stream': stream.trim(),
          interests: Array.isArray(interests) ? interests : [],
          'preferences.preferredLocation': preferredLocation.trim(),
          'preferences.careerGoals': careerGoals.trim(),
        },
      },
      { new: true, upsert: true, runValidators: true },
    )

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          fullName,
          onboardingCompleted: true,
          profileCompletion: calculateCompletion({ fullName }, profile),
        },
      },
      { new: true },
    )

    return res.status(200).json({
      message: 'Student onboarding profile saved.',
      user: formatUser(user),
      profile,
    })
  } catch (error) {
    next(error)
  }
})

router.put('/profile', async (req, res, next) => {
  try {
    const {
      fullName = req.user.fullName,
      mobile = '',
      state = '',
      city = '',
      currentQualification = '',
      boardOrUniversity = '',
      collegeOrUniversity = '',
      stream = '',
      passingYear = '',
      percentage = '',
      interests = [],
      preferredState = '',
      preferredCity = '',
      budget = '',
      careerGoals = '',
    } = req.body

    if (!fullName.trim() || fullName.trim().length < 2) {
      return res.status(400).json({ message: 'Full name must be at least 2 characters.' })
    }

    const nameParts = fullName.trim().split(/\s+/).filter(Boolean)
    const parsedYear = passingYear ? Number(passingYear) : undefined
    const parsedPct = percentage !== '' && percentage !== null ? Number(percentage) : undefined

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        $set: {
          firstName: nameParts[0] || '',
          middleName: nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : '',
          lastName: nameParts.length > 1 ? nameParts[nameParts.length - 1] : '',
          'personal.state': state.trim(),
          'personal.city': city.trim(),
          'education.currentQualification': currentQualification.trim(),
          'education.boardOrUniversity': boardOrUniversity.trim(),
          'education.collegeOrUniversity': collegeOrUniversity.trim(),
          'education.stream': stream.trim(),
          ...(parsedYear ? { 'education.passingYear': parsedYear } : {}),
          ...(parsedPct !== undefined && !Number.isNaN(parsedPct)
            ? { 'education.percentage': parsedPct }
            : {}),
          interests: Array.isArray(interests) ? interests : [],
          'preferences.preferredState': preferredState.trim(),
          'preferences.preferredCity': preferredCity.trim(),
          'preferences.preferredLocation': [preferredCity, preferredState]
            .map((v) => v.trim())
            .filter(Boolean)
            .join(', '),
          'preferences.budget': budget.trim(),
          'preferences.careerGoals': careerGoals.trim(),
        },
      },
      { new: true, upsert: true, runValidators: true },
    )

    const completion = calculateCompletion({ fullName: fullName.trim() }, profile)
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          fullName: fullName.trim(),
          mobile: mobile.trim(),
          onboardingCompleted: Boolean(currentQualification.trim()),
          profileCompletion: completion,
        },
      },
      { new: true },
    )

    return res.status(200).json({
      message: 'Profile updated successfully.',
      user: formatUser(user),
      profile,
    })
  } catch (error) {
    next(error)
  }
})

router.post('/profile/photo', (req, res, next) => {
  upload.single('photo')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Invalid image upload.' })
    }
    if (!req.file) {
      return res.status(400).json({ message: 'Please choose a JPG, PNG, or WEBP image file.' })
    }

    try {
      const baseUrl = `${req.protocol}://${req.get('host')}`
      const avatarUrl = `${baseUrl}/uploads/avatars/${req.file.filename}`

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: { avatar: avatarUrl } },
        { new: true },
      )

      return res.status(200).json({
        message: 'Profile photo updated.',
        avatar: avatarUrl,
        user: formatUser(user),
      })
    } catch (error) {
      next(error)
    }
  })
})

router.delete('/profile/photo', async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { avatar: '' } },
      { new: true },
    )
    return res.status(200).json({
      message: 'Profile photo removed.',
      user: formatUser(user),
    })
  } catch (error) {
    next(error)
  }
})

router.put('/learning-progress', async (req, res, next) => {
  try {
    const { courseKey = '', completedTopics = [] } = req.body
    if (!courseKey.trim()) {
      return res.status(400).json({ message: 'courseKey is required.' })
    }
    const profile = await StudentProfile.findOne({ user: req.user._id })
    if (!profile) {
      return res.status(404).json({ message: 'Student profile not found.' })
    }

    const existing = profile.learningProgress.find((item) => item.courseKey === courseKey.trim())
    if (existing) {
      existing.completedTopics = Array.isArray(completedTopics) ? completedTopics : []
    } else {
      profile.learningProgress.push({
        courseKey: courseKey.trim(),
        completedTopics: Array.isArray(completedTopics) ? completedTopics : [],
      })
    }
    await profile.save()
    return res.status(200).json({ learningProgress: profile.learningProgress })
  } catch (error) {
    next(error)
  }
})

router.get('/settings', async (req, res, next) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id })
    res.status(200).json({
      user: formatUser(req.user),
      settings: profile?.settings || {},
      preferences: profile?.preferences || {},
      education: profile?.education || {},
      interests: profile?.interests || [],
    })
  } catch (error) {
    next(error)
  }
})

router.put('/settings', async (req, res, next) => {
  try {
    const { fullName, phone, settings, preferences, education, interests } = req.body
    if (fullName && fullName.trim()) {
      req.user.fullName = fullName.trim()
      await req.user.save()
    }
    const update = {}
    if (phone !== undefined) update.phone = phone
    if (settings) update.settings = settings
    if (preferences) update.preferences = preferences
    if (education) update.education = education
    if (Array.isArray(interests)) update.interests = interests

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: update },
      { new: true, upsert: true },
    )

    res.status(200).json({
      message: 'Settings saved successfully.',
      user: formatUser(req.user),
      profile,
    })
  } catch (error) {
    next(error)
  }
})

router.get('/notifications', async (req, res, next) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(20)
    res.status(200).json({ notifications })
  } catch (error) {
    next(error)
  }
})

export default router
