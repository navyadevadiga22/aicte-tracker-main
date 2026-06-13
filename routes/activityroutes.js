import express from 'express';
import {
  getAllActivities,
  getActivityById,
  createActivity,
  updateActivity,
  deleteActivity
} from '../controllers/activityController.js';
import uploadBanner from '../middleware/uploadBanner.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';

const router = express.Router();

router.get('/', protect, getAllActivities);
router.get('/:id', protect, getActivityById);
router.post('/', protect, authorizeRoles('mentor', 'admin', 'organizer'), uploadBanner.single('banner_image'), createActivity);
router.put('/:id', protect, authorizeRoles('mentor', 'admin', 'organizer'), uploadBanner.single('banner_image'), updateActivity);
router.delete('/:id', protect, authorizeRoles('mentor', 'admin', 'organizer'), deleteActivity);

export default router;