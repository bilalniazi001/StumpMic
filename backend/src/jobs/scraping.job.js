const cron = require('node-cron');
const scrapingService = require('../services/scraping/scraping.service');
const logger = require('../utils/logger');
const socketUtils = require('../utils/socketUtils');

// Adaptive Scraper Job
let isJobBusy = false;

const scrapingJob = cron.schedule('*/30 * * * * *', async () => {
  if (isJobBusy) {
    logger.warn('Scraping job is already running, skipping this tick.');
    return;
  }

  try {
    isJobBusy = true;
    
    // Random Jitter (5-10 seconds) to avoid detection patterns
    const jitter = Math.floor(Math.random() * 5000);
    await new Promise(resolve => setTimeout(resolve, jitter));

    logger.info('Running adaptive scraping job...');
    const syncedMatches = await scrapingService.syncLiveScores();

    if (syncedMatches && syncedMatches.length > 0) {
      // Real-time broadcast to all connected clients
      const io = socketUtils.getIO();
      if (io) {
        io.emit('SCORE_UPDATE', syncedMatches);
        logger.info(`Broadcasted updates for ${syncedMatches.length} matches via socket.io`);
      }
    } else {
      logger.info('No updates to broadcast.');
    }

  } catch (error) {
    logger.error('Error in scheduled scraping job: %O', error);
  } finally {
    isJobBusy = false;
  }
});

module.exports = scrapingJob;
