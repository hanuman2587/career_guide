const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateRegisterInput({
  fullName,
  email,
  password,
  confirmPassword,
  agreedToTerms,
}) {
  if (!fullName || !fullName.trim() || fullName.trim().length < 2) {
    return 'Full name must be at least 2 characters.'
  }
  if (!email || !EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address.'
  }
  if (!password || password.length < 8) {
    return 'Password must be at least 8 characters long.'
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return 'Password must include both letters and numbers.'
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return 'Password and Confirm Password do not match.'
  }
  if (agreedToTerms !== true) {
    return 'You must agree to the Terms & Conditions.'
  }
  return null
}

export function validateLoginInput({ email, password }) {
  if (!email || !EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address.'
  }
  if (!password) {
    return 'Password is required.'
  }
  return null
}
