import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStandings } from '../hooks/useStandings';
import { fetchRaceSchedule } from '../services/api';
import DriverStandings from '../components/standings/DriverStandings';
import ConstructorStandings from '../components/standings/ConstructorStandings';
import CountdownTimer from '../components/races/CountdownTimer';
import RaceCalendar from '../components/races/RaceCalendar';
import { StandingSkeleton } from '../components/ui/Skeleton';
import { getTeamColor } from '../utils/teamColors';
import { getFlag } from '../utils/countryFlags';

function SectionHeader({ title, emoji, linkTo }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-lg flex items-center gap-2">
        <span>{emoji}</span> {title}
      </h2>
      {linkTo && (
        <a href={linkTo} className="text-xs text-f1-red hover:text-f1-red/80 font-medium transition-colors">
          View All →
        </a>
      )}
    </div>
  );
}

function LastRaceWinner({ lastRace }) {
  if (!lastRace) return null;
  const teamColor = getTeamColor(lastRace.winner.teamId);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card gradient-border p-5 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
        style={{ background: `radial-gradient(circle, ${teamColor}, transparent)` }} />
      <div className="text-[10px] text-f1-muted uppercase tracking-[0.2em] mb-2">Last Race Winner</div>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{ backgroundColor: teamColor + '22' }}>
          🏆
        </div>
        <div>
          <div className="font-display font-bold text-lg">
            {lastRace.winner.firstName} <span className="text-white">{lastRace.winner.lastName}</span>
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs px-2 py-0.5 rounded-md font-medium"
              style={{ backgroundColor: teamColor + '22', color: teamColor }}>
              {lastRace.winner.team}
            </span>
            <span className="text-xs text-f1-muted">{lastRace.name}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatsOverview({ drivers, constructors }) {
  if (!drivers || !constructors) return null;

  const leader = drivers.drivers[0];
  const totalRaces = parseInt(drivers.round);
  const topTeam = constructors.constructors[0];

  const stats = [
    { label: 'Championship Leader', value: `${leader.driver.firstName} ${leader.driver.lastName}`, sub: `${leader.points} pts`, color: getTeamColor(leader.team.id) },
    { label: 'Top Constructor', value: topTeam.team.name, sub: `${topTeam.points} pts`, color: getTeamColor(topTeam.team.id) },
    { label: 'Races Completed', value: totalRaces, sub: `of 22`, color: '#E10600' },
    { label: 'Season', value: drivers.season || '2026', sub: 'Current', color: '#E10600' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-4 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }} />
          <div className="text-[10px] text-f1-muted uppercase tracking-[0.15em] mb-1">{stat.label}</div>
          <div className="font-display font-bold text-lg truncate" style={{ color: stat.color }}>{stat.value}</div>
          <div className="text-xs text-f1-muted">{stat.sub}</div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Dashboard({ socket }) {
  const { drivers, constructors, lastRace, loading } = useStandings(socket);
  const [nextRace, setNextRace] = useState(null);

  useEffect(() => {
    fetchRaceSchedule().then(races => {
      const now = new Date();
      const next = races.find(r => new Date(`${r.date}T${r.time}`) > now);
      setNextRace(next);
    }).catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      {/* Hero - Next Race Countdown */}
      {nextRace && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card gradient-border p-6 sm:p-8 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-f1-red/5 via-transparent to-transparent" />
          <div className="relative z-10">
            <div className="text-center mb-6">
              <div className="text-[10px] text-f1-muted uppercase tracking-[0.3em] mb-1">Next Race</div>
              <h1 className="font-display font-black text-2xl sm:text-3xl mb-1">
                {getFlag(nextRace.circuit.country)} {nextRace.name}
              </h1>
              <div className="text-sm text-f1-muted">
                {nextRace.circuit.name} · {nextRace.circuit.locality}, {nextRace.circuit.country}
              </div>
            </div>
            <CountdownTimer race={nextRace} />
          </div>
        </motion.div>
      )}

      {/* Stats Overview */}
      {!loading && <StatsOverview drivers={drivers} constructors={constructors} />}

      {/* Last Race Winner */}
      <LastRaceWinner lastRace={lastRace} />

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Driver Standings */}
        <div>
          <SectionHeader title="Driver Standings" emoji="🏎️" linkTo="/drivers" />
          {loading ? <StandingSkeleton /> : <DriverStandings data={drivers} compact />}
        </div>

        {/* Constructor Standings + Calendar */}
        <div className="space-y-6">
          <div>
            <SectionHeader title="Constructor Standings" emoji="🏗️" linkTo="/constructors" />
            {loading ? <StandingSkeleton /> : <ConstructorStandings data={constructors} compact />}
          </div>

          <div>
            <SectionHeader title="Race Calendar" emoji="📅" linkTo="/calendar" />
            <RaceCalendar compact />
          </div>
        </div>
      </div>
    </div>
  );
}
