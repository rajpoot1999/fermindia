/**
 * Mount all feature routes here.
 */

const express = require('express');
const authRoutes = require('./authRoutes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    success: true,
    service: 'Fern India API',
    version: 'v1',
    endpoints: {
      auth: {
        signup: 'POST /auth/signup',
        login: 'POST /auth/login',
        refresh: 'POST /auth/refresh',
        logout: 'POST /auth/logout',
        me: 'GET  /auth/me',
      },
      // Future: products, projects, designers, orders, etc.
    },
  });
});

router.use('/auth', authRoutes);

module.exports = router;
