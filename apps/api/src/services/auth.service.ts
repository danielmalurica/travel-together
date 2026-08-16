import { type RegisterDTO } from '@travel-together/shared';
import { authRepository } from '../repositories/auth.repository';
import { comparePassword, hashPassword } from '../utils/password.utis';
import { AppError } from '../utils/appError.utils';
import { generateToken } from '../utils/jwt';

export const authService = {
    register: async (userData: RegisterDTO) => {
        const existingUser = await authRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new AppError('User already exists', 400);
        }

        const passwordHash = await hashPassword(userData.password);

        const newUser = await authRepository.registerUser({
            ...userData,
            passwordHash,
        });

        const token = generateToken({ userId: newUser.id, email: newUser.email, role: newUser.role });

        return { ...newUser, token };
    },
    login: async (email: string, password: string) => {
        const user = await authRepository.findByEmail(email);
        if (!user) {
            throw new AppError('User not found', 404);
        }

        const isPasswordValid = await comparePassword(password, user.password_hash);
        if (!isPasswordValid) {
            throw new AppError('Invalid password', 401);
        }

        const token = generateToken({ userId: user.id, email: user.email, role: user.role });

        return { token, user: { id: user.id, email: user.email, role: user.role } };
    }
}