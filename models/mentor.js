import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Mentor = sequelize.define('Mentor', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  m_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  ph_no: { type: DataTypes.STRING, allowNull: false },
  department: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true, tableName: 'Mentor' });

export default Mentor;