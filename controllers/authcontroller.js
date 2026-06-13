import Student from '../models/student.js';
import Mentor from '../models/Mentor.js';
import Organizer from '../models/Organizer.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

export const registerStudent = async (req, res) => {
  try {
    const { s_name, email, password, usn, semester, mentor_id, b_id } = req.body;
    const existing = await Student.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const student = await Student.create({ s_name, email, password: hashed, usn, semester, mentor_id, b_id });
    res.status(201).json({
      message: 'Student registered successfully',
      token: generateToken(student.id, 'student'),
      student: { id: student.id, s_name: student.s_name, email: student.email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

export const loginStudent = async (req, res) => {
  try {
    const { usn, password } = req.body;
    const student = await Student.findOne({ where: { usn } });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({
      message: 'Login successful',
      token: generateToken(student.id, 'student'),
      student: { id: student.id, s_name: student.s_name, email: student.email, usn: student.usn }
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

export const registerMentor = async (req, res) => {
  try {
    const { m_name, email, password, ph_no, department } = req.body;
    const existing = await Mentor.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const mentor = await Mentor.create({ m_name, email, password: hashed, ph_no, department });
    res.status(201).json({
      message: 'Mentor registered successfully',
      token: generateToken(mentor.id, 'mentor'),
      mentor: { id: mentor.id, m_name: mentor.m_name, email: mentor.email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

export const loginMentor = async (req, res) => {
  try {
    const { email, ph_no, password } = req.body;
    const mentor = await Mentor.findOne({ where: { email } });
    if (!mentor) return res.status(404).json({ message: 'Mentor not found' });
    if (mentor.ph_no !== ph_no) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, mentor.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({
      message: 'Login successful',
      token: generateToken(mentor.id, 'mentor'),
      mentor: { id: mentor.id, m_name: mentor.m_name, email: mentor.email, ph_no: mentor.ph_no }
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

export const registerOrganizer = async (req, res) => {
  try {
    const { org_name, email, password, ph_no, org_type } = req.body;
    const existing = await Organizer.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const organizer = await Organizer.create({ org_name, email, password: hashed, ph_no, org_type });
    res.status(201).json({
      message: 'Organizer registered successfully',
      token: generateToken(organizer.id, 'organizer'),
      organizer: { id: organizer.id, org_name: organizer.org_name, email: organizer.email }
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

export const loginOrganizer = async (req, res) => {
  try {
    const { email, ph_no, password } = req.body;
    const organizer = await Organizer.findOne({ where: { email } });
    if (!organizer) return res.status(404).json({ message: 'Organizer not found' });
    if (organizer.ph_no !== ph_no) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, organizer.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({
      message: 'Login successful',
      token: generateToken(organizer.id, 'organizer'),
      organizer: { id: organizer.id, org_name: organizer.org_name, email: organizer.email, ph_no: organizer.ph_no }
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};