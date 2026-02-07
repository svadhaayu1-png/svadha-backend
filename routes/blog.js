import express from 'express';
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog
} from '../controllers/blogController.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getBlogs);
router.get('/:slug', getBlog);
router.post('/', authenticate, upload.single('image'), createBlog);
router.put('/:id', authenticate, upload.single('image'), updateBlog);
router.delete('/:id', authenticate, deleteBlog);

export default router;

