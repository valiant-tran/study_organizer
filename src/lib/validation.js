const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const MIN_PASSWORD_LENGTH = 12

export function validateName(name) {
  if (!name.trim()) return 'Please enter your name.'
  if (name.trim().length > 80) return 'Name must be 80 characters or fewer.'
  return ''
}

export function validateEmail(email) {
  if (!email.trim()) return 'Please enter your email.'
  if (!EMAIL_RE.test(email.trim())) return 'Please enter a valid email address.'
  return ''
}

export function validatePassword(password) {
  if (!password) return 'Please enter a password.'
  if (password.length < MIN_PASSWORD_LENGTH)
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
  return ''
}

export function validateConfirm(password, confirm) {
  if (!confirm) return 'Please confirm your password.'
  if (password !== confirm) return 'Passwords do not match.'
  return ''
}
