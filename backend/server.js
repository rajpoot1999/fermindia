/**
 * Fern India Backend - Entry Point
 *
 * Boots the Express app and connects to MySQL.
 */

require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    // Verify DB connection
    await sequelize.authenticate();
    logger.info('✅  MySQL connection established successfully.');

    // Start HTTP server
    app.listen(PORT, () => {
      logger.info(`🚀  Fern India API running on http://localhost:${PORT}`);
      logger.info(`    Environment: ${process.env.NODE_ENV || 'development'}`);
      logger.info(`    API Prefix:  ${process.env.API_PREFIX || '/api/v1'}`);
    });
  } catch (err) {
    logger.error('❌  Unable to start server:', err);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received — shutting down gracefully.');
  await sequelize.close();
  process.exit(0);
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection:', reason);
});

start();
