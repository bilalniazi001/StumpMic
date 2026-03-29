const News = require('../models/News.model');
const logger = require('../utils/logger');
const { successResponse, errorResponse } = require('../utils/response');

exports.getNews = async (req, res) => {
  try {
    const news = await News.findAll({ where: { status: 'Published' }, order: [['created_at', 'DESC']] });
    return successResponse(res, news, 'News articles fetched successfully');
  } catch (error) {
    logger.error('GetNews error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};

exports.getNewsDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const newsItem = await News.findByPk(id);
    if (!newsItem) {
      return errorResponse(res, 'News article not found', 404);
    }
    return successResponse(res, newsItem, 'News article details fetched successfully');
  } catch (error) {
    logger.error('GetNewsDetail error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};
