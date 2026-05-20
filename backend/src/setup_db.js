const { Sequelize } = require('sequelize');
require('dotenv').config({ path: '../.env' });

async function setupDB() {
  const sequelize = new Sequelize('', process.env.DB_USER, 'password', {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  });

  try {
    await sequelize.authenticate();
    console.log('Connected to MySQL server.');
    
    await sequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    console.log(`Database "${process.env.DB_NAME}" ensured.`);
    
    await sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('Failed to setup database:', err);
    process.exit(1);
  }
}

setupDB();
