import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fetchRaceResults } from '../../services/api';
import { getTeamColor } from '../../utils/teamColors';
import { getFlag } from '../../utils/countryFlags';

export default function RaceResults({ round }) {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRaceResults(round)
      .then(data => { setResults(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [round]);

  if (loading) {
    return (
      <div className="p-4 space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="shimmer-bg h-10 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!results) return <div className="p-4 text-f1-muted text-sm">Results not available</div>;

  return (
    <div className="p-3 space-y-1.5">
      <div className="text-xs text-f1-muted uppercase tracking-wider mb-2 px-1">Race Results</div>
      {results.results.slice(0, 10).map((r, idx) => {
        const teamColor = getTeamColor(r.team.id);
        return (
          <motion.div
            key={r.driver.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.03 }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-f1-dark/50 text-sm"
          >
            <span className={`w-6 text-center font-display font-bold text-xs ${
              r.position === 1 ? 'text-yellow-400' : r.position === 2 ? 'text-gray-300' : r.position === 3 ? 'text-amber-600' : 'text-f1-muted'
            }`}>
              P{r.position}
            </span>
            <div className="w-1 h-4 rounded-full" style={{ backgroundColor: teamColor }} />
            <span className="text-xs">{getFlag(r.driver.nationality)}</span>
            <span className="flex-1 truncate font-medium text-xs">
              {r.driver.firstName} <span className="font-bold text-white">{r.driver.lastName}</span>
            </span>
            <span className="text-xs text-f1-muted">{r.time || r.status}</span>
            <span className="text-xs font-mono text-f1-muted w-8 text-right">+{r.points}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
