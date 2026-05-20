const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Team = sequelize.define('Team', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  short_name: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  logo_url: {
    type: DataTypes.STRING
  },
  is_national: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  country_id: {
    type: DataTypes.INTEGER
  },
  sport_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'sports',
      key: 'id'
    }
  }
}, {
  tableName: 'teams',
  timestamps: false,
  underscored: true
});

module.exports = Team;
