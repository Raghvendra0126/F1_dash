const cron = require('node-cron');
const f1Api = require('../services/f1ApiService');
const cache = require('../services/cacheService');
const socket = require('../services/socketService');

let lastKnownRounds = 0;

async function checkForRaceCompletion() {
  try {
    const completedRounds = await f1Api.getCompletedRounds();

    if (lastKnownRounds === 0) {
      lastKnownRounds = completedRounds;
      console.log(`[CronJob] Initial completed rounds: ${completedRounds}`);
      return;
    }

    if (completedRounds > lastKnownRounds) {
      console.log(`[CronJob] New race completed! Round ${completedRounds} (was ${lastKnownRounds})`);
      lastKnownRounds = completedRounds;

      // Invalidate cache to force fresh data
      cache.invalidateStandings();

      // Fetch fresh data
      const [drivers, constructors, lastRace] = await Promise.all([
        f1Api.getDriverStandings(),
        f1Api.getConstructorStandings(),
        f1Api.getLastRaceResults(),
      ]);

      // Update cache
      cache.setStandings(cache.KEYS.DRIVER_STANDINGS, drivers);
      cache.setStandings(cache.KEYS.CONSTRUCTOR_STANDINGS, constructors);
      cache.set(cache.KEYS.LAST_RACE, lastRace, 86400);

      // Push to clients via WebSocket
      socket.emitStandingsUpdate({ drivers, constructors });
      socket.emitRaceCompleted(lastRace);
    }
  } catch (error) {
    console.error('[CronJob] Error checking for race completion:', error.message);
  }
}

function start() {
  // Run every 5 minutes
  cron.schedule('*/5 * * * *', checkForRaceCompletion);

  // Run immediately on start
  checkForRaceCompletion();

  console.log('[CronJob] Race update job started (every 5 minutes)');
}

module.exports = { start };
