// Alfath website logo colours: gold on dark brown, cream surfaces.
export const C = {
  // Token names kept for compatibility; values are the logo palette (no emerald).
  emerald: '#9A6414', // deep gold for accent text/icons on cream
  deep: '#1F1812', // dark brown hero / header surfaces
  brown: '#2B2118',
  mint: '#FBF3E4', // soft cream tile surface
  cream: '#FFF9EF', // app background
  gold: '#D9962B', // logo gold
  goldLight: '#F2C063',
  goldDark: '#9A6414',
  goldSoft: '#F7E8CC',
  ink: '#2B2118',
  muted: '#7A6A58',
  line: '#EBDCC3',
  white: '#FFFFFF',
  red: '#B3261E',
};
// Gold gradient stops (light -> logo gold -> deep gold) for hero/button accents.
export const goldGradient = ['#F2C063', '#D9962B', '#9A6414'] as const;
export const shadow = { shadowColor: '#2B2118', shadowOpacity: 0.10, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 3 };
