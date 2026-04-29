const { DataTypes } = require('sequelize');
const sequelize = require('../../database/config'); // Assuming config path
const User = require('./User'); // Assuming User model path

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'proposé'
  },
  tuteurId: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id'
    },
    allowNull: true
  }
}, {
  timestamps: true
});

Project.belongsTo(User, { foreignKey: 'tuteurId', as: 'tuteur' });
User.hasMany(Project, { foreignKey: 'tuteurId', as: 'projects' });

module.exports = Project;
