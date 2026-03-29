const Joi = require('joi');

exports.matchSchema = Joi.object({
  tournamentId: Joi.number().required(),
  team1Id: Joi.number().required(),
  team2Id: Joi.number().required(),
  matchDate: Joi.date().required(),
  venue: Joi.string().required(),
  format: Joi.string().valid('Test', 'ODI', 'T20').required(),
  status: Joi.string().valid('Upcoming', 'Live', 'Completed')
});
