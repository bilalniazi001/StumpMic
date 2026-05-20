const express = require('express');
const router = express.Router();
const newsController = require('../../controllers/news.controller');

router.get('/', newsController.getNews);
router.get('/:id', newsController.getNewsDetail);

module.exports = router;
