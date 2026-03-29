const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const logger = require('./utils/logger');
const apiLimiter = require('./middleware/rateLimiter.middleware');
const errorHandler = require('./middleware/errorHandler.middleware');

const app = express();

// Trust proxy for rate limiting behind load balancers
app.set('trust proxy', 1);

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', apiLimiter);

// HTTP request logger
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Routes
const v1Routes = require('./routes/v1');
app.use('/api/v1', v1Routes);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Root route
app.get('/', (req, res) => {
  res.send('Cricket Website Backend API');
});

// Error handling middleware
app.use(errorHandler);

module.exports = app;

module.exports = app;
