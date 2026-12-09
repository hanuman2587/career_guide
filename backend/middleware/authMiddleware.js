import RevokedToken from '../models/RevokedToken.js'
import User from '../models/User.js'
import { hashToken, verifyToken } from '../utils/token.js'

/**
 * Verifies the Bearer JWT, checks it has not been revoked via logout,
 * and attaches the active user document to req.user.
 */
export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized. Missing authentication token.' })
    }

    const token = authHeader.slice(7).trim()
    if (!token) {
      return res.status(401).json({ message: 'Not authorized. Empty authentication token.' })
    }

    const decoded = verifyToken(token)
    const tokenHash = hashToken(token)
    const isRevoked = await RevokedToken.exists({ tokenHash })
    if (isRevoked) {
      return res.status(401).json({ message: 'Session has been logged out. Please log in again.' })
    }

    const user = await User.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ message: 'Account no longer exists.' })
    }
    if (!user.isActive) {
      return res.status(403).json({ message: 'Your account is deactivated. Contact support.' })
    }

    req.user = user
    req.token = token
    req.tokenExp = decoded.exp
    next()
  } catch (error) {
    return res.status(401).json({
      message:
        error.name === 'TokenExpiredError'
          ? 'Session expired. Please log in again.'
          : 'Invalid authentication token.',
    })
  }
}

/**
 * Restricts route access to specific user roles (e.g., 'student', 'admin').
 */
export function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Access denied. You do not have permission for this resource.',
      })
    }
    next()
  }
}
