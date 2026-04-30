// backend/config/database.js
// Database configuration for PostgreSQL using Sequelize ORM

const { Sequelize } = require('sequelize');
require('dotenv').config();

// Create Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME,     // database name
  process.env.DB_USER,     // username
  process.env.DB_PASSWORD, // password
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    port: process.env.DB_PORT || 5432,
    
    // Logging: set to false in production for performance
    logging: process.env.NODE_ENV === 'production' ? false : console.log,
    
    // Connection pool settings
    pool: {
      max: 5,       // maximum connections
      min: 0,       // minimum connections
      acquire: 30000, // max time (ms) to get connection before error
      idle: 10000   // max time (ms) connection can be idle before release
    },
    
    // Timezone
    timezone: '+00:00'
  }
);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected successfully');
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error.message);
    process.exit(1);
  }
};

testConnection();

module.exports = sequelize;