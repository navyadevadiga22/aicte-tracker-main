import express from 'express';
import {
  registerStudent,
  loginStudent,
  registerMentor,
  loginMentor,
  registerOrganizer,
  loginOrganizer
} from '../controllers/authController.js';

const router = express.Router();

router.post('/student/register', registerStudent);
router.post('/student/login', loginStudent);
router.post('/mentor/register', registerMentor);
router.post('/mentor/login', loginMentor);
router.post('/organizer/register', registerOrganizer);
router.post('/organizer/login', loginOrganizer);

export default router;