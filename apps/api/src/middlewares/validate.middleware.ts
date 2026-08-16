import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodType } from 'zod';
import { AppError } from '../utils/appError.utils';

export const validateBody = (schema: ZodType) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = await schema.parseAsync(req.body);
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const formattedErrors = error.issues
                    .map((err) => `${err.path.join('.')}: ${err.message}`)
                    .join(', ');

                return next(new AppError(`Date invalide: ${formattedErrors}`, 400));
            }

            next(error);
        }
    };
};

