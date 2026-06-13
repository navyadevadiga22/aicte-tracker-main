import express from 'express';
import {
  getAllApprovals,
  getApprovalById,
  createApproval,
  updateApprovalStatus,
  getMentorPendingApprovals
} from '../controllers/approvalController.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';

const router = express.Router();

router.get('/', protect, authorizeRoles('mentor', 'admin'), getAllApprovals);
router.get('/pending', protect, authorizeRoles('mentor', 'admin'), getMentorPendingApprovals);
router.put('/read/all', protect, authorizeRoles('mentor', 'admin'), updateApprovalStatus);
router.get('/:id', protect, authorizeRoles('mentor', 'admin'), getApprovalById);
router.post('/', protect, authorizeRoles('mentor', 'admin'), createApproval);
router.put('/:id/status', protect, authorizeRoles('mentor', 'admin'), updateApprovalStatus);

export default router;