import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'A apărut o eroare internă de server';

    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    });
};