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

// Match Management
router.post('/matches', validate(adminValidation.createMatch), adminMatchController.createMatch);
router.put('/matches/:id', validate(adminValidation.updateMatch), adminMatchController.updateMatch);
router.delete('/matches/:id', adminMatchController.deleteMatch);

// Player Management
router.post('/players', validate(adminValidation.createPlayer), adminPlayerController.createPlayer);
router.put('/players/:id', adminPlayerController.updatePlayer);
router.delete('/players/:id', adminPlayerController.deletePlayer);

// News Management
router.post('/news', validate(adminValidation.createNews), adminNewsController.createNews);
router.put('/news/:id', adminNewsController.updateNews);
router.delete('/news/:id', adminNewsController.deleteNews);

module.exports = router;
