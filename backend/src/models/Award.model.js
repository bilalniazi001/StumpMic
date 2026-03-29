const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Award = sequelize.define('Award', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  winner_id: {
    type: DataTypes.INTEGER
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  photo_url: {
    type: DataTypes.STRING
  }
}, {
  tableName: 'awards',
  timestamps: false,
  underscored: true
});

module.exports = Award;
