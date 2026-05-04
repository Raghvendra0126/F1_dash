import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTeamColor } from '../../utils/teamColors';

const positionClass = (pos) => {
  if (pos === 1) return 'position-gold';
  if (pos === 2) return 'position-silver';
  if (pos === 3) return 'position-bronze';
  return '';
};

export default function ConstructorStandings({ data, compact = false }) {
  if (!data?.constructors) return null;

  const teams = compact ? data.constructors.slice(0, 5) : data.constructors;
  const maxPoints = data.constructors[0]?.points || 1;

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {teams.map((entry, idx) => {
          const teamColor = getTeamColor(entry.team.id);
          const pct = (entry.points / maxPoints) * 100;

          return (
            <motion.div
              key={entry.team.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ type: 'spring', stiffness: 500, damping: 35, delay: idx * 0.05 }}
              className={`glass-card-hover relative overflow-hidden px-4 py-4 flex items-center gap-4 ${positionClass(entry.position)}`}
            >
              {/* Team color bar */}
              <div className="team-accent-bar" style={{ backgroundColor: teamColor }} />

              {/* Position */}
              <div className={`pos-badge w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-base shrink-0 ${entry.position > 3 ? 'bg-f1-dark text-f1-muted' : ''}`}>
                {entry.position}
              </div>

              {/* Team color dot + name */}
              <div className="flex-1 min-w-0 ml-1">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: teamColor, boxShadow: `0 0 10px ${teamColor}66` }} />
                  <span className="font-display font-bold text-base truncate">{entry.team.name}</span>
                </div>
                <div className="mt-2">
                  <div className="h-1.5 bg-f1-dark rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: teamColor }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1.2, delay: idx * 0.08 }}
                    />
                  </div>
                </div>
              </div>

              {/* Points + Wins */}
              <div className="text-right shrink-0">
                <motion.div
                  key={entry.points}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="font-display font-bold text-xl"
                >
                  {entry.points}
                </motion.div>
                <div className="text-[10px] text-f1-muted uppercase tracking-wider">
                  {entry.wins > 0 ? `${entry.wins} wins` : 'pts'}
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
