import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Certificate from './Certificate.js';
import Mentor from './Mentor.js';
import Student from './student.js';

const Approval = sequelize.define('Approval', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  approval_status: { type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'), defaultValue: 'Pending' },
  remarks: { type: DataTypes.STRING },
  approval_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { timestamps: true, tableName: 'Approval' });

Approval.belongsTo(Certificate, { foreignKey: 'certificate_id' });
Approval.belongsTo(Mentor, { foreignKey: 'mentor_id' });
Approval.belongsTo(Student, { foreignKey: 'student_id' });

export default Approval;