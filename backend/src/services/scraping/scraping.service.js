const logger = require('../../utils/logger');
const cricketScraper = require('../../utils/scraper');
const { LiveMatch } = require('../../models');
const { redisClient } = require('../../config/redis');

class ScrapingService {
  async syncLiveScores() {
    try {
      logger.info('Syncing live scores from multi-source scraper');
      const matches = await cricketScraper.getLiveScores();
      
      if (!matches || matches.length === 0) {
        logger.warn('No live matches found in current scrape session');
        return [];
      }

      const { Match, LiveMatch } = require('../../models');

      const syncPromises = matches.map(async (match) => {
        // 1. Find or create the parent Match record using external_id
        const [parentMatch] = await Match.findOrCreate({
          where: { external_id: String(match.id) },
          defaults: {
            match_date: new Date(),
            format: 'T20',
            status: match.status || 'Live'
          }
        });

        // Update status of parentMatch if it changed
        if (parentMatch.status !== match.status && match.status) {
          await parentMatch.update({ status: match.status });
        }

        // 2. Use the local parentMatch.id for the LiveMatch record (No 'status' here)
        const [liveMatch, created] = await LiveMatch.findOrCreate({
          where: { match_id: parentMatch.id },
          defaults: {
            current_score: match.score1 || '0/0',
            overs: match.overs || '0.0'
          }
        });

        if (!created) {
          await liveMatch.update({
            current_score: match.score1 || liveMatch.current_score,
            overs: match.overs || liveMatch.overs
          });
        }
        
        return liveMatch;
      });

      const syncedMatches = await Promise.all(syncPromises);
      
      // Update Cache
      if (redisClient.isOpen) {
        await redisClient.set('live_matches_cache', JSON.stringify(syncedMatches), {
          EX: 15 // Cache for 15 seconds (aligned with refresh interval)
        });
        logger.info('Live matches updated in Redis cache');
      }

      logger.info(`Successfully synced ${syncedMatches.length} matches to database`);
      return syncedMatches;
    } catch (error) {
      logger.error('Error in ScrapingService.syncLiveScores: %O', error);
      throw error;
    }
  }

  async getCachedLiveScores() {
    if (redisClient.isOpen) {
      const cached = await redisClient.get('live_matches_cache');
      if (cached) return JSON.parse(cached);
    }
    return this.syncLiveScores(); // Fallback to DB/Sync if cache misses
  }

  async scrapeNews() {
    // Logic for news scraping
  }
}

module.exports = new ScrapingService();
