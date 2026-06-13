import express from 'express';
import {
  getMyNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
} from '../controllers/notificationController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('student'), getMyNotifications);
router.put('/read/all', protect, authorizeRoles('student'), markAllAsRead);
router.put('/:id/read', protect, authorizeRoles('student'), markAsRead);
router.delete('/:id', protect, authorizeRoles('student'), deleteNotification);

export default router;