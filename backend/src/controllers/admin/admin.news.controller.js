const logger = require('../../utils/logger');
const { News } = require('../../models');

exports.createNews = async (req, res) => {
  try {
    const { title, content, category, author_id, image_url } = req.body;
    const article = await News.create({
      title,
      content,
      category,
      author_id: author_id || req.user.id,
      image_url,
      published_at: new Date()
    });
    res.status(201).json({ status: 'success', message: 'News article created successfully', data: article });
  } catch (error) {
    logger.error('Admin createNews error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const article = await News.findByPk(id);
    if (!article) {
      return res.status(404).json({ status: 'error', message: 'News article not found' });
    }
    await article.update(req.body);
    res.status(200).json({ status: 'success', message: `News article ${id} updated`, data: article });
  } catch (error) {
    logger.error('Admin updateNews error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

exports.deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    const article = await News.findByPk(id);
    if (!article) {
      return res.status(404).json({ status: 'error', message: 'News article not found' });
    }
    await article.destroy();
    res.status(200).json({ status: 'success', message: `News article ${id} deleted` });
  } catch (error) {
    logger.error('Admin deleteNews error: %O', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
