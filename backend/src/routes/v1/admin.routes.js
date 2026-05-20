const express = require('express');
const router = express.Router();

const adminMatchController = require('../../controllers/admin/admin.match.controller');
const adminPlayerController = require('../../controllers/admin/admin.player.controller');
const adminNewsController = require('../../controllers/admin/admin.news.controller');

const authMiddleware = require('../../middleware/auth.middleware');
const adminMiddleware = require('../../middleware/admin.middleware');
const validate = require('../../middleware/validator.middleware');
const adminValidation = require('../../validations/admin.validation');

// All admin routes are protected
router.use(authMiddleware);
router.use(adminMiddleware(['Admin', 'Editor']));

const adminRankingController = require('../../controllers/admin/admin.ranking.controller');
const adminRecordController = require('../../controllers/admin/admin.record.controller');

// Match Management
router.post('/matches', validate(adminValidation.createMatch), adminMatchController.createMatch);
router.put('/matches/:id', validate(adminValidation.updateMatch), adminMatchController.updateMatch);
router.delete('/matches/:id', adminMatchController.deleteMatch);
router.put('/matches/:id/live-scorecard', adminMatchController.updateLiveScorecard);
router.put('/matches/:id/player-scorecard', adminMatchController.updatePlayerScorecard);

// Player Management
router.post('/players', validate(adminValidation.createPlayer), adminPlayerController.createPlayer);
router.put('/players/:id', validate(adminValidation.updatePlayer), adminPlayerController.updatePlayer);
router.delete('/players/:id', adminPlayerController.deletePlayer);

// News Management
router.post('/news', validate(adminValidation.createNews), adminNewsController.createNews);
router.put('/news/:id', validate(adminValidation.updateNews), adminNewsController.updateNews);
router.delete('/news/:id', adminNewsController.deleteNews);

// Rankings Management
router.post('/rankings', adminRankingController.createRanking);
router.put('/rankings/:id', adminRankingController.updateRanking);
router.delete('/rankings/:id', adminRankingController.deleteRanking);

// Records & Head-to-Head Management
router.get('/records', adminRecordController.getRecords);
router.post('/records', adminRecordController.createRecord);
router.put('/records/:id', adminRecordController.updateRecord);
router.delete('/records/:id', adminRecordController.deleteRecord);

router.get('/records/h2h', adminRecordController.getHeadToHead);
router.post('/records/h2h', adminRecordController.createHeadToHead);
router.put('/records/h2h/:id', adminRecordController.updateHeadToHead);
router.delete('/records/h2h/:id', adminRecordController.deleteHeadToHead);

module.exports = router;
