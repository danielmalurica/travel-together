import { describe, it, expect, vi, beforeEach, Mock } from 'vitest';
import pool from '../config/db';
import { authRepository } from './auth.repository';

vi.mock('../config/db', () => ({
    default: {
        query: vi.fn(),
    },
}));

describe('authRepository', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should find a user by email', async () => {
        const mockUser = { id: 1, email: 'test@example.com' };
        (pool.query as Mock).mockResolvedValue({ rows: [mockUser] });

        const result = await authRepository.findByEmail('test@example.com');
        expect(result).toEqual(mockUser);

        expect(pool.query).toHaveBeenCalledWith(
            'SELECT * FROM users WHERE email = $1',
            ['test@example.com']
        );
        expect(result).toEqual(mockUser);
    })

    it('should register a new user', async () => {
        const mockUser = { fullName: 'John Doe', email: 'test@example.com', passwordHash: 'hashedpassword', phoneNumber: '1234567890', profileImage: 'image.jpg', role: 'client' as "client" | "admin" | "guide" };
        (pool.query as Mock).mockResolvedValue({ rows: [mockUser] });

        const result = await authRepository.registerUser(mockUser);
        expect(result).toEqual(mockUser);

        expect(pool.query).toHaveBeenCalledWith(
            'INSERT INTO users (full_name, email, password_hash, phone_number, profile_image, role, status) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
            [mockUser.fullName, mockUser.email, mockUser.passwordHash, mockUser.phoneNumber, mockUser.profileImage, mockUser.role, 'active']
        );
        expect(result).toEqual(mockUser);
    })

});