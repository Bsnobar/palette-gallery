const MOODS = {
  warm:     ['#F2542D', '#F5B700', '#E36414', '#9A031E', '#FFD6A5'],
  electric: ['#00F5D4', '#F15BB5', '#FEE440', '#00BBF9', '#9B5DE5'],
  calm:     ['#A8DADC', '#457B9D', '#CDE7E1', '#8AB6D6', '#F1FAEE'],
  sunset:   ['#F2542D', '#F5B700', '#1B998B', '#6A4C93', '#FF8FB1'],
  forest:   ['#2D6A4F', '#52B788', '#95D5B2', '#1B4332', '#B7B07C'],
  retro:    ['#E07A5F', '#3D405B', '#81B29A', '#F2CC8F', '#D4A373'],
};

// Shift each RGB channel by a small random amount so no two palettes are identical.
function jitter(hex, amount = 14) {
  const n = parseInt(hex.slice(1), 16);
  const channels = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const delta = Math.round((Math.random() * 2 - 1) * amount);
    return Math.min(255, Math.max(0, v + delta));
  });
  return '#' + channels.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function getPalette(mood) {
  const base = MOODS[mood];
  return base ? base.map((c) => jitter(c)) : null;
}

module.exports = { getPalette, MOOD_NAMES: Object.keys(MOODS) };