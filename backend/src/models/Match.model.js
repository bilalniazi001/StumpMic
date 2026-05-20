const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Match = sequelize.define('Match', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  external_id: {
    type: DataTypes.STRING,
    unique: true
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
    type: DataTypes.STRING,
    allowNull: true
  },
  result: {
    type: DataTypes.STRING
  },
  series_name: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.ENUM('Upcoming', 'Live', 'Completed', 'Abandoned'),
    defaultValue: 'Upcoming'
  },
  sport_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'sports',
      key: 'id'
    }
  }
}, {
  tableName: 'matches',
  timestamps: false,
  underscored: true
});

module.exports = Match;
