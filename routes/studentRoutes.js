import express from 'express';
import path from 'path';
import fs from 'fs';
import {
  getAllStudents, getStudentById, updateStudent,
  deleteStudent, getStudentPoints
} from '../controllers/studentController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import Student from '../models/student.js';

const router = express.Router();

router.get('/', protect, getAllStudents);
router.get('/:id', protect, getStudentById);
router.put('/:id', protect, updateStudent);
router.delete('/:id', protect, authorizeRoles('admin'), deleteStudent);
router.get('/:id/points', protect, getStudentPoints);

// Download completion certificate
router.get('/:id/completion-certificate', protect, async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      attributes: ['id', 's_name', 'usn', 'total_points', 'completion_certificate_url']
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    if (!student.completion_certificate_url) {
      return res.status(404).json({ message: 'No completion certificate found. Complete 100 points to earn one.' });
    }
    const filePath = path.join(process.cwd(), student.completion_certificate_url);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Certificate file not found on server.' });
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="AICTE_Completion_${student.usn}.pdf"`);
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    res.status(500).json({ message: 'Failed to download certificate', error: err.message });
  }
});

export default router;