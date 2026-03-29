const logger = require('../utils/logger');

exports.getRankings = async (req, res) => {
  try {
    const { format, type } = req.query; // e.g. format=odi, type=batting
    res.status(200).json({ status: 'success', format, type, data: [] });
  } catch (error) {
    logger.error('GetRankings error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
