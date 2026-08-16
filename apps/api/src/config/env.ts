import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number().default(3000),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    DATABASE_URL: z.url("DATABASE_URL must be a valid URL"),
    JWT_SECRET: z.string().min(10, "JWT_SECRET must be at least 10 characters long"),
    JWT_EXPIRES_IN: z.string().trim().default('1d'),
});

export const env = envSchema.parse(process.env);