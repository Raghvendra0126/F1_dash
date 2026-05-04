export const TEAM_COLORS = {
  mclaren: '#FF8000',
  red_bull: '#3671C6',
  ferrari: '#E8002D',
  mercedes: '#27F4D2',
  aston_martin: '#229971',
  alpine: '#FF87BC',
  williams: '#64C4FF',
  rb: '#6692FF',
  haas: '#B6BABD',
  audi: '#E10600',
  cadillac: '#1E6B3A',
};

export function getTeamColor(teamId) {
  return TEAM_COLORS[teamId] || '#71717a';
}

export function getTeamGradient(teamId) {
  const color = getTeamColor(teamId);
  return `linear-gradient(135deg, ${color}22, ${color}08)`;
}
