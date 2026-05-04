const NodeCache = require('node-cache');

const standingsTTL = parseInt(process.env.CACHE_TTL_STANDINGS) || 300;
const scheduleTTL = parseInt(process.env.CACHE_TTL_SCHEDULE) || 86400;

const cache = new NodeCache({ checkperiod: 60 });

const KEYS = {
  DRIVER_STANDINGS: 'driver_standings',
  CONSTRUCTOR_STANDINGS: 'constructor_standings',
  RACE_SCHEDULE: 'race_schedule',
  LAST_RACE: 'last_race',
  COMPLETED_ROUNDS: 'completed_rounds',
};

function get(key) {
  return cache.get(key) || null;
}

function set(key, value, ttl) {
  cache.set(key, value, ttl);
}

function setStandings(key, value) {
  set(key, value, standingsTTL);
}

function setSchedule(value) {
  set(KEYS.RACE_SCHEDULE, value, scheduleTTL);
}

function invalidateStandings() {
  cache.del(KEYS.DRIVER_STANDINGS);
  cache.del(KEYS.CONSTRUCTOR_STANDINGS);
  cache.del(KEYS.LAST_RACE);
  cache.del(KEYS.COMPLETED_ROUNDS);
  console.log('[Cache] Standings cache invalidated');
}

function getStats() {
  return cache.getStats();
}

module.exports = { get, set, setStandings, setSchedule, invalidateStandings, getStats, KEYS };
