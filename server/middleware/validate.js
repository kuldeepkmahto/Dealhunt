import { validationResult } from 'express-validator';

export function validate(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    next();
    return;
  }

  res.status(422).json({
    message: 'Please check the submitted fields.',
    errors: errors.array()
  });
}
