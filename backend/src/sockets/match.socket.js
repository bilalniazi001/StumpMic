const logger = require('../utils/logger');

module.exports = (io) => {
  const matchNamespace = io.of('/matches');

  matchNamespace.on('connection', (socket) => {
    logger.info(`Socket connected to /matches: ${socket.id}`);

    socket.on('join-match', (matchId) => {
      socket.join(`match-${matchId}`);
      logger.info(`Socket ${socket.id} joined room match-${matchId}`);
    });

    socket.on('leave-match', (matchId) => {
      socket.leave(`match-${matchId}`);
      logger.info(`Socket ${socket.id} left room match-${matchId}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected from /matches: ${socket.id}`);
    });
  });

  return matchNamespace;
};
