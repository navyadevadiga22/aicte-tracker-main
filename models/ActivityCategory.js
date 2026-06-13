import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const ActivityCategory = sequelize.define('ActivityCategory', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  category_name: { type: DataTypes.STRING, allowNull: false },
  max_points: { type: DataTypes.INTEGER, allowNull: false },
  description: { type: DataTypes.STRING }
}, { timestamps: true , tableName: 'ActivityCategory'});

export default ActivityCategory;