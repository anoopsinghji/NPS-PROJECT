// src/app.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const errorHandler = require('./middleware/errorHandler');
const apiRouter = require('./routes'); // index.js in routes

const app = express();

// Middlewares
app.use(cors()); // allow all for now, tighten in prod
app.use(express.json());
app.use(morgan('dev'));

// Health check (simple route)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Fee Management API is running',
    timestamp: new Date().toISOString(),
  });
});

// Mount main API router (for future routes)
app.use('/api', apiRouter);

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;
