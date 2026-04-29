// ============================================================
// Model: User (updated)
// Description: Adds `skills` and `availability` fields.
// Role includes 'tuteur' among valid values.
// ============================================================

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },

  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },

  // Roles: coordinator manages, tuteur supervises, etudiant submits, jury evaluates
  role: {
    type: DataTypes.ENUM('coordinator', 'tuteur', 'etudiant', 'jury'),
    allowNull: false,
    defaultValue: 'etudiant',
  },

  // NEW: Tuteur's domain skills (e.g., "React, Node.js, Machine Learning")
  skills: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: null,
  },

  // NEW: Whether the tuteur is currently available to supervise new projects
  availability: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = User;
