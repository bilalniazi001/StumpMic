const Player = require('../models/Player.model');
const logger = require('../utils/logger');
const { successResponse, errorResponse } = require('../utils/response');

exports.getPlayers = async (req, res) => {
  try {
    const players = await Player.findAll();
    return successResponse(res, players, 'Players fetched successfully');
  } catch (error) {
    logger.error('GetPlayers error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};

exports.getPlayerProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);
    if (!player) {
      return errorResponse(res, 'Player not found', 404);
    }
    return successResponse(res, player, 'Player profile fetched successfully');
  } catch (error) {
    logger.error('GetPlayerProfile error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};
