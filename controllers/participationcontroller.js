import Participation from '../models/Participation.js';
import Student from '../models/student.js';
import Activity from '../models/Activity.js';
import ActivityCategory from '../models/ActivityCategory.js';

export const getAllParticipations = async (req, res) => {
  try {
    const participations = await Participation.findAll({
      include: [
        { model: Student, attributes: ['s_name', 'usn'] },
        {
          model: Activity,
          attributes: ['activity_name', 'points'],
          include: [{ model: ActivityCategory, attributes: ['category_name'] }]
        }
      ]
    });
    res.json(participations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch participations', error: err.message });
  }
};

export const getParticipationById = async (req, res) => {
  try {
    const participation = await Participation.findByPk(req.params.id, {
      include: [
        { model: Student, attributes: ['s_name', 'usn'] },
        {
          model: Activity,
          attributes: ['activity_name', 'points'],
          include: [{ model: ActivityCategory, attributes: ['category_name'] }]
        }
      ]
    });
    if (!participation) return res.status(404).json({ message: 'Participation not found' });
    res.json(participation);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch participation', error: err.message });
  }
};

// Get all participations for a specific student (used by mentor report card)
export const getParticipationsByStudent = async (req, res) => {
  try {
    const participations = await Participation.findAll({
      where: { student_id: req.params.studentId },
      include: [
        {
          model: Activity,
          attributes: ['activity_name', 'points', 'activity_date', 'venue', 'status'],
          include: [{ model: ActivityCategory, attributes: ['category_name'] }]
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(participations);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch student participations', error: err.message });
  }
};

export const createParticipation = async (req, res) => {
  try {
    const { student_id, activity_id, participation_date } = req.body;
    const existing = await Participation.findOne({ where: { student_id, activity_id } });
    if (existing) return res.status(400).json({ message: 'You have already registered for this activity' });

    const activity = await Activity.findByPk(activity_id);
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    const participation = await Participation.create({
      student_id, activity_id, participation_date,
      points_earned: activity.points,
      status: 'Pending'
    });
    res.status(201).json({ message: 'Participation created successfully', participation });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create participation', error: err.message });
  }
};

// NOTE: Points are handled by approvalController only — not here
export const updateParticipationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const participation = await Participation.findByPk(req.params.id);
    if (!participation) return res.status(404).json({ message: 'Participation not found' });
    await participation.update({ status });
    res.json({ message: 'Participation status updated', participation });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update participation', error: err.message });
  }
};