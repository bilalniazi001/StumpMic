const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const HeadToHead = sequelize.define('HeadToHead', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  team1_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  team2_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  played: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  team1_wins: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  team2_wins: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  draws: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  sport_id: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'head_to_heads',
  timestamps: false,
  underscored: true
});

module.exports = HeadToHead;
