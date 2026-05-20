const Joi = require('joi');

const createMatch = {
  body: Joi.object().keys({
    team1_id: Joi.number().required(),
    team2_id: Joi.number().required(),
    format: Joi.string().valid('Test', 'ODI', 'T20').required(),
    venue: Joi.string().required(),
    status: Joi.string().valid('Upcoming', 'Live', 'Completed', 'Abandoned').required(),
    match_date: Joi.date().required(),
    series_name: Joi.string().allow('', null),
    result: Joi.string().allow('', null),
    external_id: Joi.string().allow('', null),
  }),
};

const updateMatch = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({
    team1_id: Joi.number(),
    team2_id: Joi.number(),
    format: Joi.string().valid('Test', 'ODI', 'T20'),
    venue: Joi.string(),
    status: Joi.string().valid('Upcoming', 'Live', 'Completed', 'Abandoned'),
    match_date: Joi.date(),
    series_name: Joi.string().allow('', null),
    result: Joi.string().allow('', null),
    external_id: Joi.string().allow('', null),
  }).min(1),
};

const createPlayer = {
  body: Joi.object().keys({
    name: Joi.string().required(),
    team_id: Joi.number().required(),
    role: Joi.string().required(),
    batting_style: Joi.string().allow('', null),
    bowling_style: Joi.string().allow('', null),
    photo_url: Joi.string().allow('', null),
    dob: Joi.date().allow('', null),
    is_odi_capped: Joi.boolean(),
    is_t20_capped: Joi.boolean(),
    is_test_capped: Joi.boolean(),
    is_retired: Joi.boolean(),
    biography: Joi.string().allow('', null),
    achievements: Joi.string().allow('', null),
  }),
};

const updatePlayer = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({
    name: Joi.string(),
    team_id: Joi.number(),
    role: Joi.string(),
    batting_style: Joi.string().allow('', null),
    bowling_style: Joi.string().allow('', null),
    photo_url: Joi.string().allow('', null),
    dob: Joi.date().allow('', null),
    is_odi_capped: Joi.boolean(),
    is_t20_capped: Joi.boolean(),
    is_test_capped: Joi.boolean(),
    is_retired: Joi.boolean(),
    biography: Joi.string().allow('', null),
    achievements: Joi.string().allow('', null),
  }).min(1),
};

const createNews = {
  body: Joi.object().keys({
    title: Joi.string().required(),
    content: Joi.string().required(),
    category: Joi.string().valid('News', 'Interviews', 'Analysis', 'Videos').required(),
    author_id: Joi.number(),
    image_url: Joi.string().allow('', null),
    status: Joi.string().valid('Draft', 'Published'),
  }),
};

const updateNews = {
  params: Joi.object().keys({
    id: Joi.number().required(),
  }),
  body: Joi.object().keys({
    title: Joi.string(),
    content: Joi.string(),
    category: Joi.string().valid('News', 'Interviews', 'Analysis', 'Videos'),
    author_id: Joi.number(),
    image_url: Joi.string().allow('', null),
    status: Joi.string().valid('Draft', 'Published'),
  }).min(1),
};

module.exports = {
  createMatch,
  updateMatch,
  createPlayer,
  updatePlayer,
  createNews,
  updateNews,
};
