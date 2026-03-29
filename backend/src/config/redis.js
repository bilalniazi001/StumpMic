const { createClient } = require('redis');
const logger = require('../utils/logger');

const client = createClient({
  url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});

client.on('error', (err) => logger.error('Redis Client Error', err));

exports.connectRedis = async () => {
  try {
    if (!client.isOpen) {
      await client.connect();
    }
    logger.info('Redis client connected successfully');
  } catch (err) {
    logger.error('Failed to connect to Redis', err);
  }
  return client;
};

exports.redisClient = client;
