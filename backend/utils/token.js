import crypto from 'crypto'
import jwt from 'jsonwebtoken'

function getJwtSecret() {
  return process.env.JWT_SECRET || 'scg_dev_secret_change_in_production_2026'
}

export function generateToken(user, rememberMe = false) {
  const expiresIn = rememberMe
    ? process.env.JWT_REMEMBER_EXPIRES_IN || '7d'
    : process.env.JWT_EXPIRES_IN || '1d'

  return jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
      jti: crypto.randomUUID(),
    },
    getJwtSecret(),
    { expiresIn },
  )
}

export function verifyToken(token) {
  return jwt.verify(token, getJwtSecret())
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex')
}
