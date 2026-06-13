import Certificate from '../models/Certificate.js';
import Student from '../models/student.js';
import Participation from '../models/Participation.js';
import Activity from '../models/Activity.js';
import Approval from '../models/Approval.js';
import { createNotification } from './notificationController.js';

export const uploadCertificate = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const { student_id, participation_id } = req.body;

    const certificate = await Certificate.create({
      student_id,
      participation_id,
      certificate_url: req.file.path,
      verification_status: 'Pending',
      points_awarded: 0
    });

    const student = await Student.findByPk(student_id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    if (student.mentor_id) {
      await Approval.create({
        certificate_id: certificate.id,
        mentor_id: student.mentor_id,
        student_id: student.id,
        approval_status: 'Pending'
      });

      await createNotification(
        student.id,
        'Your certificate has been submitted and is pending mentor review.',
        'submission'
      );
    }

    res.status(201).json({ message: 'Certificate uploaded successfully', certificate });
  } catch (err) {
    res.status(500).json({ message: 'Upload failed', error: err.message });
  }
};

export const getStudentCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.findAll({
      where: { student_id: req.params.studentId },
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Participation,
          include: [
            { 
              model: Activity, 
              attributes: ['activity_name', 'points'] 
            }
          ]
        }
      ]
    });
    res.json(certificates);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch certificates', error: err.message });
  }
};

export const getCertificateById = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id, {
      include: [
        { model: Student, attributes: ['s_name', 'usn'] },
        {
          model: Participation,
          include: [
            { model: Activity, attributes: ['activity_name', 'points'] }
          ]
        }
      ]
    });
    if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
    res.json(certificate);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch certificate', error: err.message });
  }
};

export const updateCertificateStatus = async (req, res) => {
  try {
    const { verification_status, points_awarded } = req.body;
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
    await certificate.update({ verification_status, points_awarded });
    res.json({ message: 'Certificate status updated', certificate });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update certificate', error: err.message });
  }
};

export const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByPk(req.params.id);
    if (!certificate) return res.status(404).json({ message: 'Certificate not found' });
    await certificate.destroy();
    res.json({ message: 'Certificate deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete certificate', error: err.message });
  }
};