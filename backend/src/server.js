require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDB, sequelize } = require('./config/database');
const logger = require('./utils/logger');
const { Server } = require('socket.io');
const socketUtils = require('./utils/socketUtils');

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST']
  }
});

// Store IO in utility for global access
socketUtils.setIO(io);

// Initialize Socket Handlers
require('./sockets/match.socket')(io);

// Initialize Cron Jobs
require('./jobs/scraping.job');

io.on('connection', (socket) => {
  logger.info(`A user connected: ${socket.id}`);

  socket.on('disconnect', () => {
    logger.info(`User disconnected: ${socket.id}`);
  });
});

// Pass io to app for use in routes/controllers if needed
app.set('io', io);

server.listen(PORT, async () => {
  logger.info(`Server is running on port ${PORT}`);
  await connectDB();
  // Syncing is useful in dev mode, but be careful in production
  // await sequelize.sync({ alter: true }); 
});

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection! Shutting down...');
  logger.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
