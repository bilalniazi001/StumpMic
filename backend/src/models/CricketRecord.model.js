const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const CricketRecord = sequelize.define('CricketRecord', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  format: {
    type: DataTypes.ENUM('Test', 'ODI', 'T20'),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  player_name: {
    type: DataTypes.STRING
  },
  value: {
    type: DataTypes.STRING,
    allowNull: false
  },
  sport_id: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'cricket_records',
  timestamps: false,
  underscored: true
});

module.exports = CricketRecord;
