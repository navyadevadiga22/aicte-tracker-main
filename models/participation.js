import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Student from './student.js';
import Activity from './Activity.js';

const Participation = sequelize.define('Participation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  participation_date: { type: DataTypes.DATE, allowNull: false },
  points_earned: { type: DataTypes.INTEGER, defaultValue: 0 },
  status: { type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'), defaultValue: 'Pending' }
}, { timestamps: true , tableName: 'Participation'});

Participation.belongsTo(Student, { foreignKey: 'student_id' });
Participation.belongsTo(Activity, { foreignKey: 'activity_id' });

export default Participation;