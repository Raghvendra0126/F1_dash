import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RaceCalendar from '../components/races/RaceCalendar';
import CountdownTimer from '../components/races/CountdownTimer';
import { fetchRaceSchedule } from '../services/api';
import { getFlag } from '../utils/countryFlags';

export default function CalendarPage() {
  const [nextRace, setNextRace] = useState(null);

  useEffect(() => {
    fetchRaceSchedule().then(races => {
      const now = new Date();
      const next = races.find(r => new Date(`${r.date}T${r.time}`) > now);
      setNextRace(next);
    }).catch(console.error);
  }, []);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-display font-black text-3xl sm:text-4xl mb-2">
          📅 Race Calendar
        </h1>
        <p className="text-f1-muted text-sm">2026 Formula 1 Season · 22 Races</p>
      </motion.div>

      {/* Next race countdown */}
      {nextRace && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card gradient-border p-6 mb-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-f1-red/5 via-transparent to-transparent" />
          <div className="relative z-10 text-center mb-4">
            <div className="text-[10px] text-f1-muted uppercase tracking-[0.3em] mb-1">Up Next</div>
            <h2 className="font-display font-bold text-xl">
              {getFlag(nextRace.circuit.country)} {nextRace.name}
            </h2>
            <p className="text-xs text-f1-muted mt-1">{nextRace.circuit.name}</p>
          </div>
          <CountdownTimer race={nextRace} />
        </motion.div>
      )}

      <div className="text-xs text-f1-muted mb-3 px-1">Click on completed races to view results</div>
      <RaceCalendar />
    </div>
  );
}
