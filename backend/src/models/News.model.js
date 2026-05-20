const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const News = sequelize.define('News', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  author_id: {
    type: DataTypes.INTEGER
  },
  category: {
    type: DataTypes.ENUM('News', 'Interviews', 'Analysis', 'Videos'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Draft', 'Published'),
    defaultValue: 'Draft'
  },
  image_url: {
    type: DataTypes.STRING
  },
  sport_id: {
    type: DataTypes.INTEGER,
    references: {
      model: 'sports',
      key: 'id'
    }
  }
}, {
  tableName: 'news',
  timestamps: true,
  underscored: true
});

module.exports = News;
