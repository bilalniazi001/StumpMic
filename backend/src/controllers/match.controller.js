const Match = require('../models/Match.model');
const LiveMatch = require('../models/LiveMatch.model');
const logger = require('../utils/logger');
const { successResponse, errorResponse } = require('../utils/response');

exports.getLiveMatches = async (req, res) => {
  try {
    const liveMatches = await Match.findAll({
      where: { status: 'Live' },
      include: [{ model: LiveMatch, as: 'live_data' }] // Assumes association is set
    });
    return successResponse(res, liveMatches, 'Live matches fetched successfully');
  } catch (error) {
    logger.error('GetLiveMatches error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};

exports.getMatchDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const match = await Match.findByPk(id, {
      include: [{ model: LiveMatch, as: 'live_data' }]
    });
    if (!match) {
      return errorResponse(res, 'Match not found', 404);
    }
    return successResponse(res, match, 'Match details fetched successfully');
  } catch (error) {
    logger.error('GetMatchDetails error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};
