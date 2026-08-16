import { AppError } from "../utils/appError.utils";
import { verifyToken } from "../utils/jwt";
import jwt from 'jsonwebtoken';
import { asyncHandler } from "./asyncHandler";
import express from "express";

type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: string;
                email: string;
                role?: string;
            };
        }
    }
}

export const protectRoute = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {

    let token: string | undefined;

    if (req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    }
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        throw new AppError('You are not logged in. Please log in to get access.', 401);
    }

    // 3. Verificăm token-ul
    const decoded = verifyToken(token);

    req.user = decoded;

    return next();

});