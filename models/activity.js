import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import ActivityCategory from './ActivityCategory.js';
import Organizer from './Organizer.js';

const Activity = sequelize.define('Activity', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  activity_name: { type: DataTypes.STRING, allowNull: false },
  points: { type: DataTypes.INTEGER, allowNull: false },
  start_date: { type: DataTypes.DATE, allowNull: false },
  end_date: { type: DataTypes.DATE, allowNull: false },
  activity_date: { type: DataTypes.DATE },
  description: { type: DataTypes.STRING },
  venue: { type: DataTypes.STRING },
  capacity: { type: DataTypes.INTEGER },
  registration_deadline: { type: DataTypes.DATE },
  status: { type: DataTypes.ENUM('Open', 'Closed', 'Upcoming'), defaultValue: 'Open' },
  banner_image: { type: DataTypes.STRING(500) }
}, { timestamps: true, tableName: 'Activity' });

Activity.belongsTo(ActivityCategory, { foreignKey: 'category_id' });
Activity.belongsTo(Organizer, { foreignKey: 'organizer_id' });

export default Activity;