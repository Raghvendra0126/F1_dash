const axios = require('axios');
const { CURRENT_SEASON } = require('../utils/constants');

const BASE_URL = process.env.F1_API_BASE_URL || 'https://api.jolpi.ca/ergast/f1';

// Simple rate limiter: max 4 requests per second
let lastRequestTime = 0;
const MIN_INTERVAL = 260; // ms between requests

async function rateLimitedRequest(url) {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < MIN_INTERVAL) {
    await new Promise(resolve => setTimeout(resolve, MIN_INTERVAL - elapsed));
  }
  lastRequestTime = Date.now();

  try {
    const response = await axios.get(url, { timeout: 15000 });
    return response.data;
  } catch (error) {
    console.error(`[F1 API] Error fetching ${url}:`, error.message);
    throw error;
  }
}

async function getDriverStandings() {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}/driverStandings.json`);
  const standings = data?.MRData?.StandingsTable?.StandingsLists?.[0];
  if (!standings) return { season: CURRENT_SEASON, round: '0', drivers: [] };

  return {
    season: standings.season,
    round: standings.round,
    drivers: standings.DriverStandings.map(ds => ({
      position: parseInt(ds.position),
      points: parseFloat(ds.points),
      wins: parseInt(ds.wins),
      driver: {
        id: ds.Driver.driverId,
        code: ds.Driver.code,
        number: ds.Driver.permanentNumber,
        firstName: ds.Driver.givenName,
        lastName: ds.Driver.familyName,
        nationality: ds.Driver.nationality,
        url: ds.Driver.url,
      },
      team: {
        id: ds.Constructors[0]?.constructorId,
        name: ds.Constructors[0]?.name,
        nationality: ds.Constructors[0]?.nationality,
      },
    })),
  };
}

async function getConstructorStandings() {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}/constructorStandings.json`);
  const standings = data?.MRData?.StandingsTable?.StandingsLists?.[0];
  if (!standings) return { season: CURRENT_SEASON, round: '0', constructors: [] };

  return {
    season: standings.season,
    round: standings.round,
    constructors: standings.ConstructorStandings.map(cs => ({
      position: parseInt(cs.position),
      points: parseFloat(cs.points),
      wins: parseInt(cs.wins),
      team: {
        id: cs.Constructor.constructorId,
        name: cs.Constructor.name,
        nationality: cs.Constructor.nationality,
        url: cs.Constructor.url,
      },
    })),
  };
}

async function getRaceSchedule() {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}.json`);
  const races = data?.MRData?.RaceTable?.Races || [];

  return races.map(race => ({
    round: parseInt(race.round),
    name: race.raceName,
    url: race.url,
    date: race.date,
    time: race.time,
    circuit: {
      id: race.Circuit.circuitId,
      name: race.Circuit.circuitName,
      locality: race.Circuit.Location.locality,
      country: race.Circuit.Location.country,
      lat: parseFloat(race.Circuit.Location.lat),
      lng: parseFloat(race.Circuit.Location.long),
    },
    sessions: {
      fp1: race.FirstPractice ? { date: race.FirstPractice.date, time: race.FirstPractice.time } : null,
      fp2: race.SecondPractice ? { date: race.SecondPractice.date, time: race.SecondPractice.time } : null,
      fp3: race.ThirdPractice ? { date: race.ThirdPractice.date, time: race.ThirdPractice.time } : null,
      qualifying: race.Qualifying ? { date: race.Qualifying.date, time: race.Qualifying.time } : null,
      sprint: race.Sprint ? { date: race.Sprint.date, time: race.Sprint.time } : null,
      sprintQualifying: race.SprintQualifying ? { date: race.SprintQualifying.date, time: race.SprintQualifying.time } : null,
    },
  }));
}

async function getRaceResults(round) {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}/${round}/results.json?limit=25`);
  const race = data?.MRData?.RaceTable?.Races?.[0];
  if (!race) return null;

  return {
    round: parseInt(race.round),
    name: race.raceName,
    date: race.date,
    circuit: {
      name: race.Circuit.circuitName,
      locality: race.Circuit.Location.locality,
      country: race.Circuit.Location.country,
    },
    results: race.Results.map(r => ({
      position: parseInt(r.position),
      points: parseFloat(r.points),
      grid: parseInt(r.grid),
      laps: parseInt(r.laps),
      status: r.status,
      time: r.Time?.time || null,
      driver: {
        id: r.Driver.driverId,
        code: r.Driver.code,
        firstName: r.Driver.givenName,
        lastName: r.Driver.familyName,
        nationality: r.Driver.nationality,
      },
      team: {
        id: r.Constructor.constructorId,
        name: r.Constructor.name,
      },
      fastestLap: r.FastestLap ? {
        rank: parseInt(r.FastestLap.rank),
        lap: parseInt(r.FastestLap.lap),
        time: r.FastestLap.Time?.time,
      } : null,
    })),
  };
}

async function getLastRaceResults() {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}/results/1.json?limit=30`);
  const races = data?.MRData?.RaceTable?.Races || [];
  if (races.length === 0) return null;

  const lastRace = races[races.length - 1];
  return {
    round: parseInt(lastRace.round),
    name: lastRace.raceName,
    date: lastRace.date,
    winner: {
      id: lastRace.Results[0].Driver.driverId,
      code: lastRace.Results[0].Driver.code,
      firstName: lastRace.Results[0].Driver.givenName,
      lastName: lastRace.Results[0].Driver.familyName,
      team: lastRace.Results[0].Constructor.name,
      teamId: lastRace.Results[0].Constructor.constructorId,
    },
  };
}

async function getCompletedRounds() {
  const data = await rateLimitedRequest(`${BASE_URL}/${CURRENT_SEASON}/results/1.json?limit=30`);
  const races = data?.MRData?.RaceTable?.Races || [];
  return races.length;
}

module.exports = {
  getDriverStandings,
  getConstructorStandings,
  getRaceSchedule,
  getRaceResults,
  getLastRaceResults,
  getCompletedRounds,
};
