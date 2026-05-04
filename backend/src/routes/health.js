const express = require('express');
const router = express.Router();
const cache = require('../services/cacheService');
const socket = require('../services/socketService');

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    cache: cache.getStats(),
    connectedClients: socket.getConnectedClients(),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
