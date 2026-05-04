import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', icon: '🏠', label: 'Dashboard' },
  { to: '/drivers', icon: '🏎️', label: 'Drivers' },
  { to: '/constructors', icon: '🏗️', label: 'Constructors' },
  { to: '/calendar', icon: '📅', label: 'Calendar' },
];

export default function Navbar({ connected }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-f1-black/80 backdrop-blur-xl border-b border-f1-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-f1-red flex items-center justify-center font-display font-black text-white text-lg shadow-lg shadow-f1-red/30 group-hover:shadow-f1-red/50 transition-shadow">
              F1
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-base leading-tight">FORMULA 1</div>
              <div className="text-[10px] text-f1-muted tracking-[0.3em] uppercase">Dashboard</div>
            </div>
          </NavLink>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-f1-red/10 text-f1-red'
                      : 'text-f1-muted hover:text-f1-text hover:bg-f1-card'
                  }`
                }
              >
                <span className="text-base">{item.icon}</span>
                <span className="hidden md:inline">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Status indicator */}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-400 shadow-lg shadow-green-400/50' : 'bg-red-400'} animate-pulse`} />
            <span className="text-[10px] text-f1-muted hidden sm:inline">
              {connected ? 'LIVE' : 'OFFLINE'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
