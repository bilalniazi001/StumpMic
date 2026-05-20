const logger = require('../utils/logger');
const { Ranking } = require('../models');

exports.getRankings = async (req, res) => {
  try {
    const { format, type } = req.query; // e.g. format=odi, type=batting
    const whereClause = {};
    if (format) whereClause.format = format;
    if (type) whereClause.type = type;
    
    const rankings = await Ranking.findAll({ where: whereClause });
    res.status(200).json({ status: 'success', format, type, data: rankings });
  } catch (error) {
    logger.error('GetRankings error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
