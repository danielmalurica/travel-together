import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "./appError.utils";


export interface JwtPayloadCustom {
    userId: string;
    email: string;
    role?: string;
}

export const generateToken = (payload: JwtPayloadCustom): string => {
    const options: SignOptions = {
        expiresIn: env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
    };

    console.log("Token will expire in:", env.JWT_EXPIRES_IN);

    return jwt.sign(payload, env.JWT_SECRET, options);
};

export const verifyToken = (token: string): JwtPayloadCustom => {
    try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayloadCustom;
        return decoded;
    } catch (error) {
        if (error instanceof Error && error.name === 'TokenExpiredError') {
            throw new AppError('Session expired. Please log in again.', 401);
        }

        throw new AppError('Invalid or tampered token.', 401);
    }
};