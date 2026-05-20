const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const matchRoutes = require('./match.routes');
const rankingRoutes = require('./ranking.routes');
const playerRoutes = require('./player.routes');
const newsRoutes = require('./news.routes');
const adminRoutes = require('./admin.routes');

router.use('/auth', authRoutes);
router.use('/matches', matchRoutes);
router.use('/rankings', rankingRoutes);
router.use('/players', playerRoutes);
router.use('/news', newsRoutes);
router.use('/admin', adminRoutes);
router.use('/sports', require('./sport.routes'));

module.exports = router;
