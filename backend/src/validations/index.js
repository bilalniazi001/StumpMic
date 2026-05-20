const Joi = require('joi');

exports.newsSchema = Joi.object({
  title: Joi.string().required().min(5),
  content: Joi.string().required().min(20),
  category: Joi.string().valid('News', 'Interviews', 'Analysis', 'Videos').required(),
  status: Joi.string().valid('Draft', 'Published'),
  authorId: Joi.number().required()
});

exports.teamSchema = Joi.object({
  name: Joi.string().required(),
  shortName: Joi.string().required().max(10),
  logoUrl: Joi.string().uri().optional(),
  isNational: Joi.boolean().optional()
});

exports.awardSchema = Joi.object({
  title: Joi.string().required(),
  year: Joi.number().required(),
  winnerId: Joi.number().required(),
  category: Joi.string().required(),
  description: Joi.string().optional(),
  photoUrl: Joi.string().uri().optional()
});

exports.rankingSchema = Joi.object({
  playerId: Joi.number().optional(),
  teamId: Joi.number().optional(),
  format: Joi.string().valid('Test', 'ODI', 'T20').required(),
  type: Joi.string().valid('Batting', 'Bowling', 'All-rounder', 'Team').required(),
  rating: Joi.number().required(),
  rank: Joi.number().required()
});
