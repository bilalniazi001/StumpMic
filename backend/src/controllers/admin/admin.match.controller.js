const logger = require('../../utils/logger');
const { Match } = require('../../models');

exports.createMatch = async (req, res) => {
  try {
    const { team1_id, team2_id, match_type, venue, status, match_date } = req.body;
    const match = await Match.create({
      team1_id,
      team2_id,
      match_type,
      venue,
      status,
      match_date
    });
    res.status(201).json({ status: 'success', message: 'Match created successfully', data: match });
  } catch (error) {
    logger.error('Admin createMatch error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updateMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const match = await Match.findByPk(id);
    if (!match) {
      return res.status(404).json({ status: 'error', message: 'Match not found' });
    }
    await match.update(req.body);
    res.status(200).json({ status: 'success', message: `Match ${id} updated`, data: match });
  } catch (error) {
    logger.error('Admin updateMatch error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deleteMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const match = await Match.findByPk(id);
    if (!match) {
      return res.status(404).json({ status: 'error', message: 'Match not found' });
    }
    await match.destroy();
    res.status(200).json({ status: 'success', message: `Match ${id} deleted` });
  } catch (error) {
    logger.error('Admin deleteMatch error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

const { LiveMatch, Statistic } = require('../../models');

exports.updateLiveScorecard = async (req, res) => {
  try {
    const { id } = req.params; // match id
    let liveMatch = await LiveMatch.findOne({ where: { match_id: id } });
    if (!liveMatch) {
      liveMatch = await LiveMatch.create({ match_id: id, ...req.body });
    } else {
      await liveMatch.update(req.body);
    }
    res.status(200).json({ status: 'success', message: 'Live scorecard updated', data: liveMatch });
  } catch (error) {
    logger.error('Admin updateLiveScorecard error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updatePlayerScorecard = async (req, res) => {
  try {
    const { id } = req.params; // match id
    const { player_id, runs, balls_faced, wickets, overs_bowled, catches, strike_rate, economy } = req.body;
    let stat = await Statistic.findOne({ where: { match_id: id, player_id } });
    if (!stat) {
      stat = await Statistic.create({ match_id: id, ...req.body });
    } else {
      await stat.update(req.body);
    }
    res.status(200).json({ status: 'success', message: 'Player scorecard updated', data: stat });
  } catch (error) {
    logger.error('Admin updatePlayerScorecard error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
