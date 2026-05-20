const express = require('express');
const router = express.Router();
const sportController = require('../../controllers/sport.controller');

router.get('/', sportController.getAllSports);
router.get('/:slug', sportController.getSportBySlug);
router.post('/', sportController.createSport);

module.exports = router;
