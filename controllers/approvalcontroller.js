import Approval from '../models/Approval.js';
import Certificate from '../models/Certificate.js';
import Student from '../models/student.js';
import Mentor from '../models/Mentor.js';
import Participation from '../models/Participation.js';
import Activity from '../models/activity.js';
import { createNotification } from './notificationController.js';
import { generateCompletionCertificate } from '../utils/generateCompletionCertificate.js';

export const getAllApprovals = async (req, res) => {
  try {
    const approvals = await Approval.findAll({
      include: [
        {
          model: Certificate,
          include: [
            { model: Student, attributes: ['id', 's_name', 'usn', 'total_points', 'mentor_id'] }
          ]
        },
        { model: Mentor, attributes: ['m_name', 'email'] }
      ]
    });
    res.json(approvals);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch approvals', error: err.message });
  }
};

export const getMentorPendingApprovals = async (req, res) => {
  try {
    const mentor_id = req.user.id;
    const approvals = await Approval.findAll({
      where: { mentor_id, approval_status: 'Pending' },
      include: [
        {
          model: Certificate,
          include: [
            { model: Student, attributes: ['id', 's_name', 'usn'] },
            { model: Participation, attributes: ['id', 'activity_id'] }
          ]
        }
      ]
    });
    res.json(approvals);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch pending approvals', error: err.message });
  }
};

export const createApproval = async (req, res) => {
  try {
    const { certificate_id, mentor_id, student_id } = req.body;
    const approval = await Approval.create({
      certificate_id, mentor_id, student_id,
      approval_status: 'Pending'
    });
    res.status(201).json({ message: 'Approval created successfully', approval });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create approval', error: err.message });
  }
};

export const updateApprovalStatus = async (req, res) => {
  try {
    const { approval_status, remarks } = req.body;

    const approval = await Approval.findByPk(req.params.id, {
      include: [
        {
          model: Certificate,
          include: [
            { model: Student, attributes: ['id', 's_name', 'usn'] },
            {
              model: Participation,
              include: [{ model: Activity, attributes: ['points'] }]
            }
          ]
        }
      ]
    });

    if (!approval) return res.status(404).json({ message: 'Approval not found' });

    await approval.update({ approval_status, remarks, approval_date: new Date() });

    // Points come from activity set by organizer, not mentor input
    const points = approval.Certificate?.Participation?.Activity?.points ?? 0;

    await Certificate.update(
      { verification_status: approval_status, points_awarded: points },
      { where: { id: approval.certificate_id } }
    );

    if (approval.Certificate?.Participation?.id) {
      await Participation.update(
        { status: approval_status },
        { where: { id: approval.Certificate.Participation.id } }
      );
    }

    if (approval_status === 'Approved' && approval.Certificate?.Student) {
      const student = await Student.findByPk(approval.Certificate.Student.id);
      const prevPoints = student.total_points || 0;
      const newTotal = prevPoints + points;

      await student.update({ total_points: newTotal });

      await createNotification(
        student.id,
        `Your certificate has been approved! ${points} points added to your account.`,
        'approval'
      );

      // Auto-generate completion certificate when student first hits 100
      if (prevPoints < 100 && newTotal >= 100) {
        try {
          const pdfPath = await generateCompletionCertificate({
            s_name: student.s_name,
            usn: student.usn
          });
          await student.update({ completion_certificate_url: pdfPath });
          await createNotification(
            student.id,
            `🎉 Congratulations! You have completed all 100 AICTE Activity Points. Your completion certificate is ready to download!`,
            'completion'
          );
          console.log(`✅ Completion certificate generated for ${student.s_name} (${student.usn})`);
        } catch (pdfErr) {
          console.error('❌ Failed to generate completion certificate:', pdfErr.message);
        }
      }
    }

    if (approval_status === 'Rejected' && approval.Certificate?.Student) {
      await createNotification(
        approval.Certificate.Student.id,
        `Your certificate was rejected. Reason: ${remarks || 'No reason provided'}`,
        'rejection'
      );
    }

    res.json({ message: 'Approval status updated', approval });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update approval', error: err.message });
  }
};

export const getApprovalById = async (req, res) => {
  try {
    const approval = await Approval.findByPk(req.params.id, {
      include: [
        { model: Certificate },
        { model: Student, attributes: ['s_name', 'usn'] },
        { model: Mentor, attributes: ['m_name', 'email'] }
      ]
    });
    if (!approval) return res.status(404).json({ message: 'Approval not found' });
    res.json(approval);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch approval', error: err.message });
  }
};