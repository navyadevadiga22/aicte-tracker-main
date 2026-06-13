import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';

// Import all models so Sequelize can sync them
import './models/Branch.js';
import './models/Mentor.js';
import './models/student.js';
import './models/ActivityCategory.js';
import './models/Organizer.js';
import './models/Activity.js';
import './models/Participation.js';
import './models/Certificate.js';
import './models/Approval.js';
import './models/Notification.js';

import studentRoutes from './routes/studentRoutes.js';
import activityRoutes from './routes/activityRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';
import participationRoutes from './routes/participationRoutes.js';
import approvalRoutes from './routes/approvalRoutes.js';
import authRoutes from './routes/authRoutes.js';
import activityCategoryRoutes from './routes/activitycategoryroutes.js';
import notificationRoutes from './routes/notificationroutes.js';

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/participations', participationRoutes);
app.use('/api/approvals', approvalRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/categories', activityCategoryRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
    res.send('AICTE Tracker Backend Running Successfully');
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});