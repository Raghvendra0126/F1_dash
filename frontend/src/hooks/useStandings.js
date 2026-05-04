import { useState, useEffect, useCallback } from 'react';
import { fetchDriverStandings, fetchConstructorStandings, fetchLastRace } from '../services/api';

export function useStandings(socket) {
  const [drivers, setDrivers] = useState(null);
  const [constructors, setConstructors] = useState(null);
  const [lastRace, setLastRace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [d, c, lr] = await Promise.all([
        fetchDriverStandings(),
        fetchConstructorStandings(),
        fetchLastRace(),
      ]);
      setDrivers(d);
      setConstructors(c);
      setLastRace(lr);
      setError(null);
    } catch (err) {
      console.error('Failed to load standings:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Listen for real-time updates
  useEffect(() => {
    if (!socket) return;

    const handleStandingsUpdate = (data) => {
      if (data.drivers) setDrivers(data.drivers);
      if (data.constructors) setConstructors(data.constructors);
    };

    const handleRaceCompleted = (data) => {
      setLastRace(data);
    };

    socket.on('standings:updated', handleStandingsUpdate);
    socket.on('race:completed', handleRaceCompleted);

    return () => {
      socket.off('standings:updated', handleStandingsUpdate);
      socket.off('race:completed', handleRaceCompleted);
    };
  }, [socket]);

  return { drivers, constructors, lastRace, loading, error, refresh: loadData };
}
