const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Statistic = sequelize.define('Statistic', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  match_id: {
    type: DataTypes.INTEGER
  },
  player_id: {
    type: DataTypes.INTEGER
  },
  runs: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  balls_faced: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  wickets: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  overs_bowled: {
    type: DataTypes.DECIMAL(4, 1),
    defaultValue: 0.0
  },
  catches: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  strike_rate: {
    type: DataTypes.DECIMAL(6, 2),
    defaultValue: 0.00
  },
  economy: {
    type: DataTypes.DECIMAL(6, 2),
    defaultValue: 0.00
  },
  stats_json: {
    type: DataTypes.JSON
  }
}, {
  tableName: 'match_stats',
  timestamps: false,
  underscored: true
});

module.exports = Statistic;
