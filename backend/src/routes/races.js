const express = require('express');
const router = express.Router();
const f1Api = require('../services/f1ApiService');
const cache = require('../services/cacheService');

// GET /api/races/schedule
router.get('/schedule', async (req, res) => {
  try {
    let data = cache.get(cache.KEYS.RACE_SCHEDULE);
    if (!data) {
      data = await f1Api.getRaceSchedule();
      cache.setSchedule(data);
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('[Races] Error fetching schedule:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch race schedule' });
  }
});

// GET /api/races/last
router.get('/last', async (req, res) => {
  try {
    let data = cache.get(cache.KEYS.LAST_RACE);
    if (!data) {
      data = await f1Api.getLastRaceResults();
      cache.set(cache.KEYS.LAST_RACE, data, 86400);
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('[Races] Error fetching last race:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch last race results' });
  }
});

// GET /api/races/:round/results
router.get('/:round/results', async (req, res) => {
  try {
    const { round } = req.params;
    const cacheKey = `race_results_${round}`;
    let data = cache.get(cacheKey);
    if (!data) {
      data = await f1Api.getRaceResults(round);
      if (data) {
        cache.set(cacheKey, data, 86400);
      }
    }
    if (!data) {
      return res.status(404).json({ success: false, error: 'Race results not found' });
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('[Races] Error fetching race results:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch race results' });
  }
});

module.exports = router;
