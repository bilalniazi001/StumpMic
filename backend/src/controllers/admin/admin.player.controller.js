const logger = require('../../utils/logger');
const { Player } = require('../../models');

exports.createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json({ status: 'success', message: 'Player created successfully', data: player });
  } catch (error) {
    logger.error('Admin createPlayer error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);
    if (!player) {
      return res.status(404).json({ status: 'error', message: 'Player not found' });
    }
    await player.update(req.body);
    res.status(200).json({ status: 'success', message: `Player ${id} updated`, data: player });
  } catch (error) {
    logger.error('Admin updatePlayer error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);
    if (!player) {
      return res.status(404).json({ status: 'error', message: 'Player not found' });
    }
    await player.destroy();
    res.status(200).json({ status: 'success', message: `Player ${id} deleted` });
  } catch (error) {
    logger.error('Admin deletePlayer error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
