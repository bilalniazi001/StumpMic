const logger = require('../../utils/logger');
const { CricketRecord, HeadToHead } = require('../../models');

// CRICKET RECORDS CRUD

exports.createRecord = async (req, res) => {
  try {
    const { title, format, category, player_name, value } = req.body;
    const record = await CricketRecord.create({
      title,
      format,
      category,
      player_name,
      value,
      sport_id: 1 // Default to Cricket for now
    });
    res.status(201).json({ status: 'success', message: 'Record created successfully', data: record });
  } catch (error) {
    logger.error('Admin createRecord error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await CricketRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ status: 'error', message: 'Record not found' });
    }
    await record.update(req.body);
    res.status(200).json({ status: 'success', message: `Record ${id} updated`, data: record });
  } catch (error) {
    logger.error('Admin updateRecord error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await CricketRecord.findByPk(id);
    if (!record) {
      return res.status(404).json({ status: 'error', message: 'Record not found' });
    }
    await record.destroy();
    res.status(200).json({ status: 'success', message: `Record ${id} deleted` });
  } catch (error) {
    logger.error('Admin deleteRecord error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

// HEAD TO HEAD CRUD

exports.createHeadToHead = async (req, res) => {
  try {
    const { team1_id, team2_id, played, team1_wins, team2_wins, draws } = req.body;
    const h2h = await HeadToHead.create({
      team1_id,
      team2_id,
      played: played || 0,
      team1_wins: team1_wins || 0,
      team2_wins: team2_wins || 0,
      draws: draws || 0,
      sport_id: 1 // Default to Cricket for now
    });
    res.status(201).json({ status: 'success', message: 'HeadToHead created successfully', data: h2h });
  } catch (error) {
    logger.error('Admin createHeadToHead error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updateHeadToHead = async (req, res) => {
  try {
    const { id } = req.params;
    const h2h = await HeadToHead.findByPk(id);
    if (!h2h) {
      return res.status(404).json({ status: 'error', message: 'HeadToHead not found' });
    }
    await h2h.update(req.body);
    res.status(200).json({ status: 'success', message: `HeadToHead ${id} updated`, data: h2h });
  } catch (error) {
    logger.error('Admin updateHeadToHead error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deleteHeadToHead = async (req, res) => {
  try {
    const { id } = req.params;
    const h2h = await HeadToHead.findByPk(id);
    if (!h2h) {
      return res.status(404).json({ status: 'error', message: 'HeadToHead not found' });
    }
    await h2h.destroy();
    res.status(200).json({ status: 'success', message: `HeadToHead ${id} deleted` });
  } catch (error) {
    logger.error('Admin deleteHeadToHead error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const records = await CricketRecord.findAll();
    res.status(200).json({ status: 'success', data: records });
  } catch (error) {
    logger.error('Admin getRecords error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.getHeadToHead = async (req, res) => {
  try {
    const h2h = await HeadToHead.findAll();
    res.status(200).json({ status: 'success', data: h2h });
  } catch (error) {
    logger.error('Admin getHeadToHead error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
