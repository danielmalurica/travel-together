import express from "express";
import { RegisterDTO } from "@travel-together/shared";
import { authService } from "../services/auth.service";
import { asyncHandler } from "../middlewares/asyncHandler";
import { sendResponse } from "../utils/response.utils";
import { AppError } from "../utils/appError.utils";
import { generateToken } from "../utils/jwt";
import { env } from '../config/env';

type Request = express.Request;
type Response = express.Response;
type NextFunction = express.NextFunction;

export const authController = {
    registerUser: asyncHandler(async (req: Request, res: Response) => {
        const userData = req.body;

        console.log("Received user data:", userData);

        //const newUser = await authService.register(userData);
        //const { password_hash, role: _role, ...rest } = newUser;

        //return sendResponse(res, 200, rest, "User successfully created");
    }),

    loginUser: asyncHandler(
        async (req: Request, res: Response, next: NextFunction) => {
            const email = req.body.email;
            const password = req.body.password;

            if (!email || !password) {
                return next(new AppError("Please provide email and password", 400));
            }

            const { user, token } = await authService.login(email, password);


            res.cookie('jwt', token, {
                httpOnly: true,
                secure: env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 24 * 60 * 60 * 1000,
            });

            return sendResponse(res, 200, { user }, "Login successfully");
        }
    ),

    logout: async (req: Request, res: Response) => {
        res.clearCookie('jwt', {
            httpOnly: true,
            sameSite: 'lax',
            secure: env.NODE_ENV === 'production',
        });

        return sendResponse(res, 200, null, "Logout successful");
    },

    test: asyncHandler(async (req: Request, res: Response) => {
        return sendResponse(res, 200, { user: req.user }, "Protected route accessed successfully");
    })
};