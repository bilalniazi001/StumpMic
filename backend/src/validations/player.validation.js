const Joi = require('joi');

exports.playerSchema = Joi.object({
  name: Joi.string().required(),
  countryId: Joi.number().required(),
  dob: Joi.date().optional(),
  battingStyle: Joi.string().optional(),
  bowlingStyle: Joi.string().optional(),
  photoUrl: Joi.string().uri().optional()
});
