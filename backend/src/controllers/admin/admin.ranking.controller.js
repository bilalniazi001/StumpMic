const logger = require('../../utils/logger');
const { Ranking } = require('../../models');

exports.createRanking = async (req, res) => {
  try {
    const { player_id, team_id, format, type, rating, rank, date } = req.body;
    const ranking = await Ranking.create({
      player_id,
      team_id,
      format,
      type,
      rating,
      rank,
      date,
      sport_id: 1 // Default to Cricket for now
    });
    res.status(201).json({ status: 'success', message: 'Ranking created successfully', data: ranking });
  } catch (error) {
    logger.error('Admin createRanking error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updateRanking = async (req, res) => {
  try {
    const { id } = req.params;
    const ranking = await Ranking.findByPk(id);
    if (!ranking) {
      return res.status(404).json({ status: 'error', message: 'Ranking not found' });
    }
    await ranking.update(req.body);
    res.status(200).json({ status: 'success', message: `Ranking ${id} updated`, data: ranking });
  } catch (error) {
    logger.error('Admin updateRanking error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deleteRanking = async (req, res) => {
  try {
    const { id } = req.params;
    const ranking = await Ranking.findByPk(id);
    if (!ranking) {
      return res.status(404).json({ status: 'error', message: 'Ranking not found' });
    }
    await ranking.destroy();
    res.status(200).json({ status: 'success', message: `Ranking ${id} deleted` });
  } catch (error) {
    logger.error('Admin deleteRanking error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
