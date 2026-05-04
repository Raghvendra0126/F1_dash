const express = require('express');
const router = express.Router();
const f1Api = require('../services/f1ApiService');
const cache = require('../services/cacheService');

// GET /api/standings/drivers
router.get('/drivers', async (req, res) => {
  try {
    let data = cache.get(cache.KEYS.DRIVER_STANDINGS);
    if (!data) {
      data = await f1Api.getDriverStandings();
      cache.setStandings(cache.KEYS.DRIVER_STANDINGS, data);
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('[Standings] Error fetching driver standings:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch driver standings' });
  }
});

// GET /api/standings/constructors
router.get('/constructors', async (req, res) => {
  try {
    let data = cache.get(cache.KEYS.CONSTRUCTOR_STANDINGS);
    if (!data) {
      data = await f1Api.getConstructorStandings();
      cache.setStandings(cache.KEYS.CONSTRUCTOR_STANDINGS, data);
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('[Standings] Error fetching constructor standings:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch constructor standings' });
  }
});

module.exports = router;
