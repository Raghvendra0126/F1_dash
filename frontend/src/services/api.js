import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
});

export async function fetchDriverStandings() {
  const res = await api.get('/standings/drivers');
  return res.data.data;
}

export async function fetchConstructorStandings() {
  const res = await api.get('/standings/constructors');
  return res.data.data;
}

export async function fetchRaceSchedule() {
  const res = await api.get('/races/schedule');
  return res.data.data;
}

export async function fetchLastRace() {
  const res = await api.get('/races/last');
  return res.data.data;
}

export async function fetchRaceResults(round) {
  const res = await api.get(`/races/${round}/results`);
  return res.data.data;
}
