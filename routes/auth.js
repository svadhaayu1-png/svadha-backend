import express from 'express';
import { login, register, getCurrentUser } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', authenticate, register); // Only authenticated users can register
router.get('/me', authenticate, getCurrentUser);

export default router;

