import { Request, Response } from 'express';
import { AppError } from '../utils/appError.utils';

export const errorHandler = (
    err: AppError,
    req: Request,
    res: Response,
) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'A apărut o eroare internă de server';

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    });
};