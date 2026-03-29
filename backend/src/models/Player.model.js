const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  country_id: {
    type: DataTypes.INTEGER
  },
  dob: {
    type: DataTypes.DATEONLY
  },
  batting_style: {
    type: DataTypes.STRING
  },
  bowling_style: {
    type: DataTypes.STRING
  },
  role: {
    type: DataTypes.STRING
  },
  photo_url: {
    type: DataTypes.STRING
  }
}, {
  tableName: 'players',
  timestamps: false,
  underscored: true
});

module.exports = Player;
