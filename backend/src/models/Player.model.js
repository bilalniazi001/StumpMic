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
  },
  team_id: {
    type: DataTypes.INTEGER
  },
  is_odi_capped: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  is_t20_capped: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  is_test_capped: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  is_retired: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  biography: {
    type: DataTypes.TEXT
  },
  achievements: {
    type: DataTypes.TEXT
  },
  sport_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'sports',
      key: 'id'
    }
  }
}, {
  tableName: 'players',
  timestamps: false,
  underscored: true
});

module.exports = Player;
