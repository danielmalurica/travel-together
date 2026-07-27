import { z } from 'zod'

export const UserSchema = z.object({
    userId: z.string(),
    fullName: z.string(),
    email: z.email(),
    password: z.string(),
    phoneNumber: z.string(),
    profileImage: z.string(),
    role: z.string(),
    status: z.string()
})