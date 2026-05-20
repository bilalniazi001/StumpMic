const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Ranking = sequelize.define('Ranking', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  player_id: {
    type: DataTypes.INTEGER
  },
  team_id: {
    type: DataTypes.INTEGER
  },
  format: {
    type: DataTypes.ENUM('Test', 'ODI', 'T20'),
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('Batting', 'Bowling', 'All-rounder', 'Team'),
    allowNull: false
  },
  rating: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  rank: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  sport_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'sports',
      key: 'id'
    }
  }
}, {
  tableName: 'rankings',
  timestamps: false,
  underscored: true
});

module.exports = Ranking;
