import express from 'express';
import {
  getAllParticipations,
  getParticipationById,
  getParticipationsByStudent,
  createParticipation,
  updateParticipationStatus
} from '../controllers/participationController.js';
import { protect, authorizeRoles } from '../middleware/authmiddleware.js';
 
const router = express.Router();
 
router.get('/', protect, getAllParticipations);
router.get('/student/:studentId', protect, authorizeRoles('student', 'mentor', 'admin'), getParticipationsByStudent);
router.get('/:id', protect, getParticipationById);
router.post('/', protect, authorizeRoles('student', 'admin'), createParticipation);
router.put('/:id/status', protect, authorizeRoles('mentor', 'admin'), updateParticipationStatus);
 
export default router;