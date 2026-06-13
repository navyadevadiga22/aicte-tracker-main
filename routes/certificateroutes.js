import express from 'express';
import {
  uploadCertificate,
  getStudentCertificates,
  getCertificateById,
  updateCertificateStatus,
  deleteCertificate
} from '../controllers/certificateController.js';
import upload from '../middleware/upload.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/upload', protect, authorizeRoles('student', 'admin'), upload.single('certificate'), uploadCertificate);
router.get('/student/:studentId', protect, getStudentCertificates);
router.get('/:id', protect, getCertificateById);
router.put('/:id/status', protect, authorizeRoles('mentor', 'admin'), updateCertificateStatus);
router.delete('/:id', protect, authorizeRoles('mentor', 'admin'), deleteCertificate);

export default router;