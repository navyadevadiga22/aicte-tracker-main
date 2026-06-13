import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Student from './student.js';
import Participation from './Participation.js';

const Certificate = sequelize.define('Certificate', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  certificate_url: { type: DataTypes.STRING, allowNull: false },
  upload_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  extracted_text: { type: DataTypes.TEXT },
  verification_status: { type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'), defaultValue: 'Pending' },
  points_awarded: { type: DataTypes.INTEGER, defaultValue: 0 },
  qr_code: { type: DataTypes.STRING }
}, { timestamps: true , tableName: 'Certificate'});

Certificate.belongsTo(Student, { foreignKey: 'student_id' });
Certificate.belongsTo(Participation, { foreignKey: 'participation_id' });

export default Certificate;