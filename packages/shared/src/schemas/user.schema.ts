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

export const registerSchema = z.object({
    fullName: z.string().min(3, "Your name should be at least 3 characters long"),
    email: z.email('Invalid E-mail'),
    password: z.string().min(6, "Your password should be at least 6 characters long"),
    phoneNumber: z.string().min(10, "Your phone number should be at least 10 characters long"),
    profileImage: z.url("Profile image must be a valid URL"),
    role: z.enum(['client', 'admin', 'guide'], "Role must be either 'client', 'admin', or 'guide'"),

});

export const loginSchema = z.object({
    email: z.email('Invalid E-mail'),
    password: z.string().min(6, "Your password should be at least 6 characters long"),
});

export type RegisterDTO = z.infer<typeof registerSchema>

export type LoginDTO = z.infer<typeof loginSchema>