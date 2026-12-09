import crypto from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'
import PasswordReset from '../models/PasswordReset.js'
import RevokedToken from '../models/RevokedToken.js'
import StudentProfile from '../models/StudentProfile.js'
import User from '../models/User.js'
import { generateToken, hashToken } from '../utils/token.js'
import { validateLoginInput, validateRegisterInput } from '../validators/authValidator.js'

function formatUserResponse(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    avatar: user.avatar || '',
    authProvider: user.authProvider || 'email',
    role: user.role,
    isActive: user.isActive,
    onboardingCompleted: user.onboardingCompleted,
    profileCompletion: user.profileCompletion,
    createdAt: user.createdAt,
  }
}

export async function register(req, res, next) {
  try {
    const validationError = validateRegisterInput(req.body)
    if (validationError) {
      return res.status(400).json({ message: validationError })
    }

    const normalizedEmail = req.body.email.trim().toLowerCase()
    const existingUser = await User.findOne({ email: normalizedEmail })
    if (existingUser) {
      return res.status(409).json({
        message: 'An account with this email address already exists.',
      })
    }

    const fullName = req.body.fullName.trim()
    const parts = fullName.split(/\s+/).filter(Boolean)

    // Never allow client payloads to assign admin privileges during public registration.
    const user = await User.create({
      fullName,
      email: normalizedEmail,
      mobile: req.body.mobile ? req.body.mobile.trim() : '',
      password: req.body.password,
      authProvider: 'email',
      role: 'student',
    })

    const profile = await StudentProfile.create({
      user: user._id,
      firstName: parts[0] || '',
      middleName: parts.length > 2 ? parts.slice(1, -1).join(' ') : '',
      lastName: parts.length > 1 ? parts[parts.length - 1] : '',
    })

    const token = generateToken(user, false)

    return res.status(201).json({
      message: 'Registration successful.',
      token,
      user: formatUserResponse(user),
      profile,
    })
  } catch (error) {
    next(error)
  }
}

export async function login(req, res, next) {
  try {
    const validationError = validateLoginInput(req.body)
    if (validationError) {
      return res.status(400).json({ message: validationError })
    }

    const normalizedEmail = req.body.email.trim().toLowerCase()
    const user = await User.findOne({ email: normalizedEmail }).select('+password')

    if (!user) {
      return res.status(404).json({ message: 'Account not found. Please register first.' })
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: 'Your account is currently deactivated. Please contact support.',
      })
    }

    if (user.authProvider === 'google' && !user.password) {
      return res.status(401).json({
        message: 'This account uses Google Sign-In. Please click "Continue with Google".',
      })
    }

    const isMatch = await user.comparePassword(req.body.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const profile = await StudentProfile.findOne({ user: user._id })
    const token = generateToken(user, Boolean(req.body.rememberMe))

    return res.status(200).json({
      message: 'Login successful.',
      token,
      user: formatUserResponse(user),
      profile,
    })
  } catch (error) {
    next(error)
  }
}

export async function googleAuth(req, res, next) {
  try {
    const googleClientId = (process.env.GOOGLE_CLIENT_ID || '').trim()
    if (!googleClientId) {
      return res.status(503).json({
        message:
          'Google Sign-In is not configured on the server yet. Add GOOGLE_CLIENT_ID to backend/.env.',
      })
    }

    const { credential } = req.body
    if (!credential || typeof credential !== 'string') {
      return res.status(400).json({ message: 'Missing Google ID token credential.' })
    }

    const client = new OAuth2Client(googleClientId)
    let payload
    try {
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: googleClientId,
      })
      payload = ticket.getPayload()
    } catch {
      return res.status(401).json({ message: 'Invalid or expired Google authentication token.' })
    }

    if (!payload?.email || !payload.email_verified) {
      return res.status(401).json({ message: 'Google account email is not verified.' })
    }

    const normalizedEmail = payload.email.trim().toLowerCase()
    const googleId = payload.sub
    const fullName = (payload.name || normalizedEmail.split('@')[0]).trim()
    const picture = payload.picture || ''

    let user = await User.findOne({ $or: [{ googleId }, { email: normalizedEmail }] })
    let profile

    if (user) {
      if (!user.isActive) {
        return res.status(403).json({
          message: 'Your account is currently deactivated. Please contact support.',
        })
      }
      let updated = false
      if (!user.googleId) {
        user.googleId = googleId
        updated = true
      }
      if (picture && !user.avatar) {
        user.avatar = picture
        updated = true
      }
      if (updated) await user.save()
      profile = await StudentProfile.findOne({ user: user._id })
      if (!profile) {
        profile = await StudentProfile.create({ user: user._id })
      }
    } else {
      const parts = fullName.split(/\s+/).filter(Boolean)
      user = await User.create({
        fullName,
        email: normalizedEmail,
        authProvider: 'google',
        googleId,
        avatar: picture,
        role: 'student',
      })
      profile = await StudentProfile.create({
        user: user._id,
        firstName: payload.given_name || parts[0] || '',
        lastName: payload.family_name || (parts.length > 1 ? parts[parts.length - 1] : ''),
      })
    }

    const token = generateToken(user, true)

    return res.status(200).json({
      message: 'Google authentication successful.',
      token,
      user: formatUserResponse(user),
      profile,
    })
  } catch (error) {
    next(error)
  }
}

export async function logout(req, res, next) {
  try {
    if (req.token && req.tokenExp) {
      const tokenHash = hashToken(req.token)
      const expiresAt = new Date(req.tokenExp * 1000)
      await RevokedToken.updateOne(
        { tokenHash },
        { $setOnInsert: { tokenHash, expiresAt } },
        { upsert: true },
      )
    }

    return res.status(200).json({ message: 'Logged out successfully.' })
  } catch (error) {
    next(error)
  }
}

export async function getMe(req, res, next) {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id })
    return res.status(200).json({
      user: formatUserResponse(req.user),
      profile,
    })
  } catch (error) {
    next(error)
  }
}

export async function forgotPassword(req, res, next) {
  try {
    const email = (req.body.email || '').trim().toLowerCase()
    if (!email) {
      return res.status(400).json({ message: 'Please enter your registered email address.' })
    }

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(200).json({
        message: 'If an account with that email exists, password reset instructions have been generated.',
      })
    }

    const rawToken = crypto.randomBytes(32).toString('hex')
    const tokenHash = hashToken(rawToken)
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000)

    await PasswordReset.deleteMany({ user: user._id })
    await PasswordReset.create({ user: user._id, tokenHash, expiresAt })

    const clientBase = process.env.CLIENT_URL || 'http://localhost:5173'
    const resetLink = `${clientBase}/reset-password?token=${rawToken}`

    return res.status(200).json({
      message: 'Password reset token generated (valid for 30 minutes).',
      ...(process.env.NODE_ENV !== 'production' && { devResetLink: resetLink }),
    })
  } catch (error) {
    next(error)
  }
}

export async function resetPassword(req, res, next) {
  try {
    const { token = '', password = '', confirmPassword = '' } = req.body
    if (!token.trim()) {
      return res.status(400).json({ message: 'Reset token is required.' })
    }
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and include both letters and numbers.',
      })
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' })
    }

    const tokenHash = hashToken(token.trim())
    const record = await PasswordReset.findOne({
      tokenHash,
      used: false,
      expiresAt: { $gt: new Date() },
    })

    if (!record) {
      return res.status(400).json({ message: 'Invalid or expired password reset token.' })
    }

    const user = await User.findById(record.user)
    if (!user) {
      return res.status(404).json({ message: 'Account not found.' })
    }

    user.password = password
    await user.save()

    record.used = true
    await record.save()

    return res.status(200).json({ message: 'Password reset successful. You can now log in.' })
  } catch (error) {
    next(error)
  }
}
