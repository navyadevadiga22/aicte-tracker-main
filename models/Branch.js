import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Branch = sequelize.define('Branch', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  b_name: { type: DataTypes.STRING, allowNull: false },
  c_duration: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true, tableName: 'Branch' });

export default Branch;