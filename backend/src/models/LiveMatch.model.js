const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const LiveMatch = sequelize.define('LiveMatch', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  match_id: {
    type: DataTypes.INTEGER,
    unique: true
  },
  current_score: {
    type: DataTypes.STRING(50)
  },
  overs: {
    type: DataTypes.STRING(10)
  },
  wickets: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  batsman1: {
    type: DataTypes.STRING(100)
  },
  batsman2: {
    type: DataTypes.STRING(100)
  },
  bowler: {
    type: DataTypes.STRING(100)
  },
  last_balls: {
    type: DataTypes.STRING(255)
  }
}, {
  tableName: 'live_matches',
  timestamps: true,
  createdAt: false,
  updatedAt: 'last_updated',
  underscored: true
});

module.exports = LiveMatch;
