import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

/**
 * Basic validation utility that checks if required fields are present in the request body.
 * In a fully implemented system, this would use a library like Joi or Zod.
 */
export const validateBody = (requiredFields: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const missingFields = requiredFields.filter((field) => !(field in req.body));

    if (missingFields.length > 0) {
      return next(
        new AppError(`Missing required fields: ${missingFields.join(', ')}`, 400)
      );
    }

    next();
  };
};
