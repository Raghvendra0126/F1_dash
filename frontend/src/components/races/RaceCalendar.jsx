import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getFlag } from '../../utils/countryFlags';
import { formatDate } from '../../utils/formatters';
import { fetchRaceSchedule } from '../../services/api';
import { CalendarSkeleton } from '../ui/Skeleton';
import RaceResults from './RaceResults';

export default function RaceCalendar({ compact = false }) {
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRound, setExpandedRound] = useState(null);

  useEffect(() => {
    fetchRaceSchedule()
      .then(data => { setRaces(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <CalendarSkeleton />;
  if (!races.length) return <div className="text-f1-muted text-center py-8">No races found</div>;

  const now = new Date();
  const nextRaceIdx = races.findIndex(r => new Date(`${r.date}T${r.time}`) > now);
  const displayRaces = compact ? races.slice(Math.max(0, nextRaceIdx - 1), nextRaceIdx + 4) : races;

  return (
    <div className="space-y-2">
      {displayRaces.map((race, idx) => {
        const raceDate = new Date(`${race.date}T${race.time}`);
        const isPast = raceDate < now;
        const isNext = idx + (compact ? Math.max(0, nextRaceIdx - 1) : 0) === nextRaceIdx;
        const isSprint = !!race.sessions.sprint;

        return (
          <motion.div
            key={race.round}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
          >
            <div
              onClick={() => isPast && setExpandedRound(expandedRound === race.round ? null : race.round)}
              className={`glass-card relative overflow-hidden px-4 py-3 flex items-center gap-3 transition-all duration-300 ${
                isNext ? 'border-f1-red/50 shadow-lg shadow-f1-red/10' : ''
              } ${isPast ? 'opacity-70 cursor-pointer hover:opacity-100' : ''}`}
            >
              {isNext && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-f1-red via-f1-red to-transparent" />
              )}

              {/* Round number */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${
                isNext ? 'bg-f1-red text-white' : isPast ? 'bg-green-900/30 text-green-400' : 'bg-f1-dark text-f1-muted'
              }`}>
                {isPast ? '✓' : `R${race.round}`}
              </div>

              {/* Flag + Race info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getFlag(race.circuit.country)}</span>
                  <span className="font-display font-semibold text-sm truncate">
                    {race.name}
                  </span>
                  {isSprint && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-purple-500/20 text-purple-300 rounded font-medium">SPRINT</span>
                  )}
                  {isNext && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-f1-red/20 text-f1-red rounded font-bold animate-pulse">NEXT</span>
                  )}
                </div>
                <div className="text-xs text-f1-muted mt-0.5">
                  {race.circuit.name} · {race.circuit.locality}
                </div>
              </div>

              {/* Date */}
              <div className="text-right shrink-0">
                <div className="text-xs font-medium">{formatDate(race.date)}</div>
                {race.time && (
                  <div className="text-[10px] text-f1-muted">
                    {new Date(`${race.date}T${race.time}`).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </div>
                )}
              </div>
            </div>

            {/* Expanded race results */}
            {expandedRound === race.round && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <RaceResults round={race.round} />
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
