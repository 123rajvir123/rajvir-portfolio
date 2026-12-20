import { body, validationResult } from 'express-validator';
import { sanitizeSingleLine, stripHtml } from '../utils/sanitize.js';

const textField = (field, label, { min, max }) =>
  body(field)
    .exists({ values: 'falsy' })
    .withMessage(`${label} is required.`)
    .bail()
    .isString()
    .withMessage(`${label} must be text.`)
    .bail()
    .customSanitizer(stripHtml)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .bail()
    .isLength({ min, max })
    .withMessage(
      min > 1
        ? `${label} must be between ${min} and ${max} characters.`
        : `${label} must be ${max} characters or fewer.`,
    );

export const contactValidationRules = [
  textField('name', 'Name', { min: 2, max: 80 }),
  body('email')
    .exists({ values: 'falsy' })
    .withMessage('Email is required.')
    .bail()
    .isString()
    .withMessage('Email must be text.')
    .bail()
    .customSanitizer(sanitizeSingleLine)
    .notEmpty()
    .withMessage('Email is required.')
    .bail()
    .isLength({ max: 254 })
    .withMessage('Email must be 254 characters or fewer.')
    .bail()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .customSanitizer((value) => value.toLowerCase()),
  textField('subject', 'Subject', { min: 3, max: 120 }),
  textField('message', 'Message', { min: 10, max: 2000 }),
];

export function handleValidationErrors(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));

  return res.status(422).json({
    success: false,
    message: 'Please review the highlighted fields and try again.',
    errors,
  });
}
