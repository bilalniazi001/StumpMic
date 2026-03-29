const Joi = require('joi');

const createMatch = {
  body: Joi.object().keys({
    team1_id: Joi.number().required(),
    team2_id: Joi.number().required(),
    match_type: Joi.string().valid('Test', 'ODI', 'T20').required(),
    venue: Joi.string().required(),
    status: Joi.string().valid('Upcoming', 'Live', 'Completed', 'Abandoned').required(),
    match_date: Joi.date().required(),
  }),
};

const updateMatch = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({
    team1_id: Joi.number(),
    team2_id: Joi.number(),
    match_type: Joi.string().valid('Test', 'ODI', 'T20'),
    venue: Joi.string(),
    status: Joi.string().valid('Upcoming', 'Live', 'Completed', 'Abandoned'),
    match_date: Joi.date(),
  }).min(1),
};

const createPlayer = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    team_id: Joi.number().required(),
    role: Joi.string().valid('Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper').required(),
    batting_style: Joi.string(),
    bowling_style: Joi.string(),
    image_url: Joi.string().allow('', null),
  }),
};

const createNews = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    content: Joi.string().required(),
    category: Joi.string().valid('News', 'Editorial', 'Series', 'Teams').required(),
    author_id: Joi.number(),
    image_url: Joi.string().allow('', null),
  }),
};

module.exports = {
  createMatch,
  updateMatch,
  createPlayer,
  createNews,
};
