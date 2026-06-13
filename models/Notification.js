import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Student from './student.js';

const Notification = sequelize.define('Notification', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  student_id: { type: DataTypes.INTEGER, allowNull: false },
  message: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.STRING, defaultValue: 'general' },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { timestamps: true, tableName: 'Notification' });

Notification.belongsTo(Student, { foreignKey: 'student_id' });

export default Notification;