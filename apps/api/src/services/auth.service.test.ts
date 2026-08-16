import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authRepository } from '../repositories/auth.repository';
import { authService } from './auth.service';
import { comparePassword, hashPassword } from '../utils/password.utis';
import { generateToken } from '../utils/jwt';

vi.mock('../repositories/auth.repository', () => ({
    authRepository: {
        findByEmail: vi.fn(),
        registerUser: vi.fn(),
    },
}));

vi.mock('../utils/password.utis', () => ({
    hashPassword: vi.fn(),
    comparePassword: vi.fn(),
}));

vi.mock('../utils/jwt', () => ({
    generateToken: vi.fn()
}));



describe('authService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    const mockUserData = {
        id: 1,
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        password: 'password123',
        phoneNumber: '1234567890',
        profileImage: 'profile.jpg',
        role: 'client' as "client" | "admin" | "guide",
        status: 'active',
    };


    it('should register a new user', async () => {

        const mockUser = {
            ...mockUserData,
            password: 'hashedpassword',
        };

        vi.mocked(authRepository.findByEmail).mockResolvedValue(null);
        vi.mocked(hashPassword).mockResolvedValue('hashedpassword');
        vi.mocked(authRepository.registerUser).mockResolvedValue(mockUser);

        const result = await authService.register(mockUserData);

        expect(authRepository.findByEmail).toHaveBeenCalledWith(mockUserData.email);
        expect(hashPassword).toHaveBeenCalledWith(mockUserData.password);
        expect(authRepository.registerUser).toHaveBeenCalledWith({
            ...mockUserData,
            passwordHash: 'hashedpassword',
        });
        expect(result).toEqual(mockUser);


    });

    it('should throw an error if the user already exists', async () => {
        const existingUser = {
            ...mockUserData,
            password: 'hashedpassword',
        };

        vi.mocked(authRepository.findByEmail).mockResolvedValue(existingUser);

        const result = authService.register(mockUserData);

        await expect(result).rejects.toThrow('User already exists');
        expect(authRepository.findByEmail).toHaveBeenCalledWith(mockUserData.email);
        expect(authRepository.registerUser).not.toHaveBeenCalled();
    });

    it('should login a user with valid credentials', async () => {

        const mockUser = {
            ...mockUserData,
            password_hash: 'hashedpassword',
        };

        vi.mocked(authRepository.findByEmail).mockResolvedValue(mockUser);
        vi.mocked(comparePassword).mockResolvedValue(true);
        vi.mocked(generateToken).mockReturnValue('mocked-jwt-token');

        const result = await authService.login(mockUserData.email, mockUserData.password);

        expect(authRepository.findByEmail).toHaveBeenCalledWith(mockUserData.email);
        expect(comparePassword).toHaveBeenCalledWith(mockUserData.password, mockUser.password_hash);
        expect(generateToken).toHaveBeenCalledWith({ userId: mockUser.id, email: mockUser.email, role: mockUser.role });
        expect(result).toEqual({ token: 'mocked-jwt-token', user: { id: mockUser.id, email: mockUser.email, role: mockUser.role } });
    });

    it('should throw an error if the user is not found', async () => {
        vi.mocked(authRepository.findByEmail).mockResolvedValue(null);

        const result = authService.login(mockUserData.email, mockUserData.password);

        await expect(result).rejects.toThrow('User not found');
        expect(authRepository.findByEmail).toHaveBeenCalledWith(mockUserData.email);
        expect(comparePassword).not.toHaveBeenCalled();
    });

    it('should throw an error if the password is invalid', async () => {
        const mockUser = {
            ...mockUserData,
            password_hash: 'hashedpassword',
        };

        vi.mocked(authRepository.findByEmail).mockResolvedValue(mockUser);
        vi.mocked(comparePassword).mockResolvedValue(false);

        const result = authService.login(mockUserData.email, mockUserData.password);

        await expect(result).rejects.toThrow('Invalid password');
        expect(authRepository.findByEmail).toHaveBeenCalledWith(mockUserData.email);
        expect(comparePassword).toHaveBeenCalledWith(mockUserData.password, mockUser.password_hash);
    });
})