import Activity from '../models/Activity.js';
import ActivityCategory from '../models/ActivityCategory.js';
import Organizer from '../models/Organizer.js';
import Student from '../models/student.js';
import Participation from '../models/participation.js';
import { createNotification } from './notificationController.js';
import sequelize from '../config/db.js';

export const getAllActivities = async (req, res) => {
  try {
    const activities = await Activity.findAll({
      include: [
        { model: ActivityCategory, attributes: ['category_name', 'max_points'] },
        { model: Organizer, attributes: ['org_name', 'org_type'] }
      ]
    });

    const counts = await Participation.findAll({
      attributes: ['activity_id', [sequelize.fn('COUNT', sequelize.col('id')), 'count']],
      group: ['activity_id'],
      raw: true
    });
    const countMap = {};
    counts.forEach(c => { countMap[c.activity_id] = parseInt(c.count); });

    const result = activities.map(a => ({
      ...a.toJSON(),
      participation_count: countMap[a.id] || 0
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch activities', error: err.message });
  }
};

export const getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id, {
      include: [
        { model: ActivityCategory, attributes: ['category_name', 'max_points'] },
        { model: Organizer, attributes: ['org_name', 'org_type'] }
      ]
    });
    if (!activity) return res.status(404).json({ message: 'Activity not found' });
    const count = await Participation.count({ where: { activity_id: req.params.id } });
    res.json({ ...activity.toJSON(), participation_count: count });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch activity', error: err.message });
  }
};

export const createActivity = async (req, res) => {
  try {
    const {
      activity_name, points, start_date, end_date, activity_date,
      description, category_id, organizer_id,
      venue, capacity, registration_deadline, status
    } = req.body;

    const banner_image = req.file
      ? `/uploads/activity-banners/${req.file.filename}`
      : null;

    const activity = await Activity.create({
      activity_name, points, start_date, end_date,
      activity_date, description, category_id, organizer_id,
      venue, capacity, registration_deadline,
      status: status || 'Open',
      banner_image
    });

    const students = await Student.findAll({ attributes: ['id'] });
    for (const student of students) {
      await createNotification(
        student.id,
        `New activity added: "${activity_name}" — worth ${points} points! Check the Activities page to register.`,
        'new_activity'
      );
    }

    res.status(201).json({ message: 'Activity created successfully', activity });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create activity', error: err.message });
  }
};

export const updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id);
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    const updates = { ...req.body };
    if (req.file) {
      updates.banner_image = `/uploads/activity-banners/${req.file.filename}`;
    }

    await activity.update(updates);
    res.json({ message: 'Activity updated successfully', activity });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update activity', error: err.message });
  }
};

export const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByPk(req.params.id);
    if (!activity) return res.status(404).json({ message: 'Activity not found' });
    // Delete all participation records linked to this activity first
    await Participation.destroy({ where: { activity_id: req.params.id } });
    await activity.destroy();
    res.json({ message: 'Activity deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete activity', error: err.message });
  }
};