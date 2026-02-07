import express from 'express';
import {
  getSettings,
  updateSettings
} from '../controllers/settingsController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getSettings);
router.put('/', authenticate, upload.single('heroImage'), updateSettings);

export default router;

