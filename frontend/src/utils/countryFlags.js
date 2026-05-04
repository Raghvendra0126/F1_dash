const COUNTRY_FLAGS = {
  'Australia': '🇦🇺', 'China': '🇨🇳', 'Japan': '🇯🇵', 'Bahrain': '🇧🇭',
  'Saudi Arabia': '🇸🇦', 'USA': '🇺🇸', 'Italy': '🇮🇹', 'Monaco': '🇲🇨',
  'Spain': '🇪🇸', 'Canada': '🇨🇦', 'Austria': '🇦🇹', 'UK': '🇬🇧',
  'Belgium': '🇧🇪', 'Hungary': '🇭🇺', 'Netherlands': '🇳🇱', 'Azerbaijan': '🇦🇿',
  'Singapore': '🇸🇬', 'Mexico': '🇲🇽', 'Brazil': '🇧🇷', 'Qatar': '🇶🇦',
  'UAE': '🇦🇪', 'British': '🇬🇧', 'Dutch': '🇳🇱', 'Monegasque': '🇲🇨',
  'Australian': '🇦🇺', 'German': '🇩🇪', 'French': '🇫🇷', 'Spanish': '🇪🇸',
  'Thai': '🇹🇭', 'Finnish': '🇫🇮', 'Mexican': '🇲🇽', 'Canadian': '🇨🇦',
  'Japanese': '🇯🇵', 'Danish': '🇩🇰', 'Chinese': '🇨🇳', 'Italian': '🇮🇹',
  'American': '🇺🇸', 'Swiss': '🇨🇭', 'New Zealander': '🇳🇿', 'Argentine': '🇦🇷',
  'Brazilian': '🇧🇷',
};

export function getFlag(country) {
  return COUNTRY_FLAGS[country] || '🏁';
}
