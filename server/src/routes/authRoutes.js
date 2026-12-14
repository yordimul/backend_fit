import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import { validate, registerSchema, loginSchema } from '../middlewares/validate.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', validate(registerSchema), registerUser);
router.post('/login', validate(loginSchema), loginUser);
router.get('/me', protect, getMe);

export default router;