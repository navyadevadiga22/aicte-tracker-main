import express from 'express';
import {
  getAllCategories,
  createCategory,
  deleteCateogry
} from '../controllers/activityCategoryController.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';

const router = express.Router();

router.get('/', protect, getAllCategories);
router.post('/', protect, authorizeRoles('mentor', 'admin'), createCategory);
router.delete('/:id', protect, authorizeRoles('mentor', 'admin'), deleteCateogry);

export default router;