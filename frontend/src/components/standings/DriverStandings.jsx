import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTeamColor } from '../../utils/teamColors';
import { getFlag } from '../../utils/countryFlags';

const positionClass = (pos) => {
  if (pos === 1) return 'position-gold';
  if (pos === 2) return 'position-silver';
  if (pos === 3) return 'position-bronze';
  return '';
};

export default function DriverStandings({ data, compact = false }) {
  if (!data?.drivers) return null;

  const drivers = compact ? data.drivers.slice(0, 10) : data.drivers;
  const maxPoints = data.drivers[0]?.points || 1;

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {drivers.map((entry, idx) => {
          const teamColor = getTeamColor(entry.team.id);
          const pct = (entry.points / maxPoints) * 100;

          return (
            <motion.div
              key={entry.driver.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35, delay: idx * 0.03 }}
              className={`glass-card-hover relative overflow-hidden px-4 py-3 flex items-center gap-3 ${positionClass(entry.position)}`}
            >
              {/* Team color bar */}
              <div className="team-accent-bar" style={{ backgroundColor: teamColor }} />

              {/* Position */}
              <div className={`pos-badge w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 ${entry.position > 3 ? 'bg-f1-dark text-f1-muted' : ''}`}>
                {entry.position}
              </div>

              {/* Driver info */}
              <div className="flex-1 min-w-0 ml-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs mr-0.5">{getFlag(entry.driver.nationality)}</span>
                  <span className="text-f1-muted text-xs font-mono">{entry.driver.code}</span>
                  <span className="font-display font-semibold text-sm truncate">
                    {entry.driver.firstName}{' '}
                    <span className="font-bold text-white">{entry.driver.lastName}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ backgroundColor: teamColor + '22', color: teamColor }}>
                    {entry.team.name}
                  </span>
                  {entry.wins > 0 && (
                    <span className="text-xs text-amber-400/80">🏆 {entry.wins}</span>
                  )}
                </div>
              </div>

              {/* Points */}
              <div className="text-right shrink-0">
                <motion.div
                  key={entry.points}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-display font-bold text-lg"
                >
                  {entry.points}
                </motion.div>
                <div className="text-[10px] text-f1-muted uppercase tracking-wider">pts</div>
              </div>

              {/* Points bar */}
              {!compact && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-f1-dark">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: teamColor }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, delay: idx * 0.05 }}
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
