import express from 'express';
import {
  getServices,
  getService,
  createService,
  updateService,
  deleteService
} from '../controllers/serviceController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getService);
router.post('/', authenticate, upload.single('image'), createService);
router.put('/:id', authenticate, upload.single('image'), updateService);
router.delete('/:id', authenticate, deleteService);

export default router;

