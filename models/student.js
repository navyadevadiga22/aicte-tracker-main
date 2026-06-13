import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Branch from './Branch.js';
import Mentor from './Mentor.js';

const Student = sequelize.define('Student', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  s_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  usn: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  semester: { type: DataTypes.INTEGER, allowNull: false },
  ph_no: { type: DataTypes.STRING(15) },
  section: { type: DataTypes.STRING(10) },
  total_points: { type: DataTypes.INTEGER, defaultValue: 0 },
  completion_certificate_url: { type: DataTypes.STRING }
}, { timestamps: true, tableName: 'Student' });

Student.belongsTo(Branch, { foreignKey: 'b_id' });
Student.belongsTo(Mentor, { foreignKey: 'mentor_id' });

export default Student;