import React from 'react';
import { motion } from 'framer-motion';
import ConstructorStandings from '../components/standings/ConstructorStandings';
import { useStandings } from '../hooks/useStandings';
import { StandingSkeleton } from '../components/ui/Skeleton';
import { getTeamColor } from '../utils/teamColors';

export default function ConstructorsPage({ socket }) {
  const { constructors, loading } = useStandings(socket);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-display font-black text-3xl sm:text-4xl mb-2">
          🏗️ Constructor Championship
        </h1>
        <p className="text-f1-muted text-sm">
          {constructors ? `${constructors.season} Season · After Round ${constructors.round}` : 'Loading...'}
        </p>
        {constructors && (
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {constructors.constructors.slice(0, 3).map((entry, idx) => {
              const color = getTeamColor(entry.team.id);
              const medals = ['🥇', '🥈', '🥉'];
              return (
                <div key={entry.team.id} className="glass-card px-4 py-2 inline-flex items-center gap-2">
                  <span className="text-lg">{medals[idx]}</span>
                  <div className="w-2 h-6 rounded-full" style={{ backgroundColor: color }} />
                  <div>
                    <div className="font-display font-bold text-sm">{entry.team.name}</div>
                    <div className="text-xs text-f1-muted">{entry.points} pts</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {loading ? <StandingSkeleton /> : <ConstructorStandings data={constructors} />}
    </div>
  );
}
