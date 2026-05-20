const express = require('express');
const router = express.Router();
const matchController = require('../../controllers/match.controller');

router.get('/live', matchController.getLiveMatches);
router.get('/:id', matchController.getMatchDetails);

module.exports = router;
