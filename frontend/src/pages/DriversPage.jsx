import React from 'react';
import { motion } from 'framer-motion';
import DriverStandings from '../components/standings/DriverStandings';
import { useStandings } from '../hooks/useStandings';
import { StandingSkeleton } from '../components/ui/Skeleton';

export default function DriversPage({ socket }) {
  const { drivers, loading } = useStandings(socket);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-display font-black text-3xl sm:text-4xl mb-2">
          🏎️ Driver Championship
        </h1>
        <p className="text-f1-muted text-sm">
          {drivers ? `${drivers.season} Season · After Round ${drivers.round}` : 'Loading...'}
        </p>
        {drivers && (
          <div className="flex items-center gap-4 mt-4">
            <div className="glass-card px-4 py-2 inline-flex items-center gap-2">
              <span className="text-yellow-400 text-lg">👑</span>
              <div>
                <div className="text-xs text-f1-muted">Leader</div>
                <div className="font-display font-bold text-sm">{drivers.drivers[0]?.driver.firstName} {drivers.drivers[0]?.driver.lastName}</div>
              </div>
              <span className="font-display font-bold text-lg text-yellow-400 ml-2">{drivers.drivers[0]?.points} pts</span>
            </div>
          </div>
        )}
      </motion.div>

      {loading ? <StandingSkeleton /> : <DriverStandings data={drivers} />}
    </div>
  );
}
