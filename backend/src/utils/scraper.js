const axios = require('axios');
const cheerio = require('cheerio');
const logger = require('./logger');

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_3_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3.1 Mobile/15E148 Safari/604.1',
];

class CricketScraper {
  constructor() {
    this.sources = {
      cricbuzz: {
        url: 'https://www.cricbuzz.com/cricket-match/live-scores',
        priority: 1
      },
      cricinfo: {
        url: 'https://www.espncricinfo.com/live-cricket-score',
        priority: 2
      },
      yahoo: {
        url: 'https://cricket.yahoo.net/matches',
        priority: 3
      }
    };
    this.activeSource = 'cricbuzz';
    this.failCount = 0;
  }

  getRandomHeader() {
    return {
      'User-Agent': USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)],
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
      'DNT': '1',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1',
    };
  }

  async fetchWithFailover() {
    try {
      logger.info(`Attempting to scrape from: ${this.activeSource}`);
      const response = await axios.get(this.sources[this.activeSource].url, {
        headers: this.getRandomHeader(),
        timeout: 10000
      });
      
      this.failCount = 0;
      return response.data;
    } catch (error) {
      this.failCount++;
      logger.error(`Error scraping from ${this.activeSource}: ${error.message}`);

      if (this.failCount >= 2) {
        this.switchSource();
      }
      throw error;
    }
  }

  switchSource() {
    const keys = Object.keys(this.sources);
    const currentIndex = keys.indexOf(this.activeSource);
    const nextIndex = (currentIndex + 1) % keys.length;
    this.activeSource = keys[nextIndex];
    this.failCount = 0;
    logger.warn(`Switching primary scraper source to: ${this.activeSource}`);
  }

  async getLiveScores() {
    try {
      const html = await this.fetchWithFailover();
      const $ = cheerio.load(html);
      const matches = [];

      if (this.activeSource === 'cricbuzz') {
        $('.cb-lv-scag-box').each((i, el) => {
          const match = {
            id: $(el).find('a').attr('href')?.split('/')[2],
            title: $(el).find('.cb-lv-scr-mtch-hdr').text().trim(),
            status: $(el).find('.cb-lv-scr-txt').text().trim(),
            score1: $(el).find('.cb-ovr-flo').first().text().trim(),
            score2: $(el).find('.cb-ovr-flo').last().text().trim(),
          };
          if (match.title) matches.push(match);
        });
      }
      // logic for cricinfo and yahoo will be added here

      return matches;
    } catch (error) {
      return null;
    }
  }
}

module.exports = new CricketScraper();
