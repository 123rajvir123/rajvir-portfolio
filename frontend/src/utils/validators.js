export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
  emailMax: 254,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validate a single contact form field. Returns an error string or ''. */
export function validateField(field, rawValue) {
  const value = (rawValue ?? '').trim();

  switch (field) {
    case 'name': {
      if (!value) return 'Please enter your name.';
      if (value.length < CONTACT_LIMITS.name.min) return 'Name must be at least 2 characters.';
      if (value.length > CONTACT_LIMITS.name.max) return 'Name must be 80 characters or fewer.';
      return '';
    }
    case 'email': {
      if (!value) return 'Please enter your email address.';
      if (value.length > CONTACT_LIMITS.emailMax) return 'Email must be 254 characters or fewer.';
      if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
      return '';
    }
    case 'subject': {
      if (!value) return 'Please add a subject.';
      if (value.length < CONTACT_LIMITS.subject.min) return 'Subject must be at least 3 characters.';
      if (value.length > CONTACT_LIMITS.subject.max) return 'Subject must be 120 characters or fewer.';
      return '';
    }
    case 'message': {
      if (!value) return 'Please write a message.';
      if (value.length < CONTACT_LIMITS.message.min) return 'Message must be at least 10 characters.';
      if (value.length > CONTACT_LIMITS.message.max) return 'Message must be 2000 characters or fewer.';
      return '';
    }
    default:
      return '';
  }
}

export function validateContactForm(values) {
  const fields = ['name', 'email', 'subject', 'message'];
  return fields.reduce((errors, field) => {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
    return errors;
  }, {});
}
