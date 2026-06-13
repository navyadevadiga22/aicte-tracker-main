import Student from '../models/student.js';
import Branch from '../models/Branch.js';
import Mentor from '../models/Mentor.js';

export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll({
      attributes: { exclude: ['password'] },  // ✅ ADD THIS
      include: [
        { model: Branch, attributes: ['b_name'] },
{ model: Mentor, attributes: ['m_name', 'email', 'ph_no', 'department'] }      ]
    });
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch students', error: err.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },  // ✅ ADD THIS
      include: [
        { model: Branch, attributes: ['b_name'] },
{ model: Mentor, attributes: ['m_name', 'email', 'ph_no', 'department'] }      ]
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch student', error: err.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    await student.update(req.body);
    res.json({ message: 'Student updated successfully', student });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update student', error: err.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    await student.destroy();
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete student', error: err.message });
  }
};

export const getStudentPoints = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id, {
      attributes: ['id', 's_name', 'usn', 'total_points']
    });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch points', error: err.message });
  }
};