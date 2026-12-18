/**
 * Sequelize CLI configuration (used by migrations/seeders).
 * Runtime DB connection is in src/models/index.js.
 */

require('dotenv').config();

const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: process.env.DB_DIALECT || 'mysql',
  logging: false,
  define: {
    underscored: true,
    timestamps: true,
  },
};

module.exports = {
  development: base,
  test: {
    ...base,
    database: `${process.env.DB_NAME}_test`,
  },
  production: {
    ...base,
    logging: false,
    pool: {
      max: 20,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
};
