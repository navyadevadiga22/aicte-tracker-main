import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Organizer = sequelize.define('Organizer', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  org_name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  ph_no: { type: DataTypes.STRING },
  org_type: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: true }
}, { timestamps: true, tableName: 'Organizer' });

export default Organizer;