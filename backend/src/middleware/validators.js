const { body } = require('express-validator');

const studentValidators = [
  body('first_name')
    .trim().notEmpty().withMessage('First name is required')
    .isLength({ max: 100 }).withMessage('First name must be under 100 characters'),
  body('last_name')
    .trim().notEmpty().withMessage('Last name is required')
    .isLength({ max: 100 }).withMessage('Last name must be under 100 characters'),
  body('email')
    .trim().notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address'),
  body('phone').optional({ nullable: true })
    .isMobilePhone().withMessage('Please provide a valid phone number'),
  body('dob').optional({ nullable: true })
    .isDate().withMessage('Date of birth must be a valid date (YYYY-MM-DD)'),
  body('class').optional({ nullable: true })
    .isLength({ max: 50 }).withMessage('Class must be under 50 characters'),
];

const markValidators = [
  body('subject_id')
    .notEmpty().withMessage('Subject is required')
    .isInt({ min: 1 }).withMessage('Invalid subject ID'),
  body('score')
    .notEmpty().withMessage('Score is required')
    .isFloat({ min: 0 }).withMessage('Score must be a non-negative number'),
  body('max_score').optional()
    .isFloat({ min: 1 }).withMessage('Max score must be greater than 0'),
  body('exam_date').optional()
    .isDate().withMessage('Exam date must be a valid date (YYYY-MM-DD)'),
];

const markUpdateValidators = [
  body('score')
    .notEmpty().withMessage('Score is required')
    .isFloat({ min: 0 }).withMessage('Score must be a non-negative number'),
  body('max_score').optional()
    .isFloat({ min: 1 }).withMessage('Max score must be greater than 0'),
];

module.exports = { studentValidators, markValidators, markUpdateValidators };
