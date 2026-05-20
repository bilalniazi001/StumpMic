const { Sport } = require('../models');
const logger = require('../utils/logger');

exports.getAllSports = async (req, res) => {
  try {
    const sports = await Sport.findAll({ where: { is_active: true } });
    res.status(200).json(sports);
  } catch (error) {
    logger.error('Error fetching sports:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.getSportBySlug = async (req, res) => {
  try {
    const sport = await Sport.findOne({ where: { slug: req.params.slug } });
    if (!sport) return res.status(404).json({ message: 'Sport not found' });
    res.status(200).json(sport);
  } catch (error) {
    logger.error('Error fetching sport:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

exports.createSport = async (req, res) => {
  try {
    const sport = await Sport.create(req.body);
    res.status(201).json(sport);
  } catch (error) {
    logger.error('Error creating sport:', error);
    res.status(400).json({ message: error.message });
  }
};
