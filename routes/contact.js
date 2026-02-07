import express from 'express';
import {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
  getStats
} from '../controllers/contactController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/stats', authenticate, getStats);
router.get('/', authenticate, getContacts);
router.get('/:id', authenticate, getContact);
router.post('/', createContact);
router.put('/:id', authenticate, updateContact);
router.delete('/:id', authenticate, deleteContact);

export default router;

