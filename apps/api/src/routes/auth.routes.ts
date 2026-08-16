import { Router } from 'express';
import { validateBody } from '../middlewares/validate.middleware';
import { registerSchema } from '@travel-together/shared';
import { authController } from '../controllers/auth.controller';
import { protectRoute } from '../middlewares/auth.middleware';

const router = Router();

router.post(
    '/register',
    validateBody(registerSchema),
    authController.registerUser
);

router.post('/login', authController.loginUser);
router.post('/logout', authController.logout);
router.get('/test', protectRoute, authController.test);

export default router;