const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Match = sequelize.define('Match', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  tournament_id: {
    type: DataTypes.INTEGER
  },
  team1_id: {
    type: DataTypes.INTEGER
  },
  team2_id: {
    type: DataTypes.INTEGER
  },
  match_date: {
    type: DataTypes.DATE,
    allowNull: false
  },
  venue: {
    type: DataTypes.STRING
  },
  format: {
    type: DataTypes.ENUM('Test', 'ODI', 'T20'),
    allowNull: false
  },
  result: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('Upcoming', 'Live', 'Completed', 'Abandoned'),
    defaultValue: 'Upcoming'
  }
}, {
  tableName: 'matches',
  timestamps: false,
  underscored: true
});

module.exports = Match;
