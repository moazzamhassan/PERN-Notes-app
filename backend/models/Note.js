// backend/models/Note.js
// Sequelize model definition for PostgreSQL

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Define the Note model
const Note = sequelize.define('Note', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Title cannot be empty'
      }
    }
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Content cannot be empty'
      }
    }
  }
}, {
  // Table name in database
  tableName: 'notes',
  
  // Timestamps: createdAt and updatedAt
  timestamps: true,
  
  // Use snake_case for auto-generated timestamp columns
  underscored: true,
  
  // Column names
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

// Sync model with database (creates table if not exists)
// In production, use migrations instead
Note.sync({ alter: false });

module.exports = Note;