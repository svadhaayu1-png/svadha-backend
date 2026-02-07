import express from 'express';
import {
  getTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} from '../controllers/testimonialController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getTestimonials);
router.get('/:id', getTestimonial);
router.post('/', authenticate, upload.single('image'), createTestimonial);
router.put('/:id', authenticate, upload.single('image'), updateTestimonial);
router.delete('/:id', authenticate, deleteTestimonial);

export default router;

