const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

export function validateLoginForm({ email = '', password = '' } = {}) {
  const errors = {};
  const trimmedEmail = String(email).trim();

  if (!trimmedEmail) {
    errors.email = 'Please enter your Email ID';
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid Email ID';
  }

  if (!password || String(password).trim() === '') {
    errors.password = 'Please enter your password';
  }

  return errors;
}

export function isValidCircularFile(file) {
  if (!file) return false;
  const type = (file.type || '').toLowerCase();
  if (type.startsWith('image/') || type === 'application/pdf') {
    return true;
  }
  const name = (file.name || '').toLowerCase();
  return /\.(pdf|png|jpe?g|gif|webp|bmp|svg)$/.test(name);
}
