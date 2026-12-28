// Dữ liệu người dùng, lưu trong trình duyệt: tiến độ học, câu đố, kho ván.
const read = (key, fallback) => {
  try { return { ...fallback, ...JSON.parse(localStorage.getItem(key)) }; } catch { return { ...fallback }; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* hết chỗ lưu thì bỏ qua */ }
};

const expected = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
export const eloChange = (mine, theirs, score, k) => Math.round(k * (score - expected(mine, theirs)));

// ---------- Bài học ----------
const lessons = read('lessons', {});
export const isLearned = (id) => !!lessons[id];
export function markLearned(id) { lessons[id] = Date.now(); write('lessons', lessons); }
export const learnedCount = (prefix) => Object.keys(lessons).filter((id) => id.startsWith(prefix)).length;

// ---------- Câu đố ----------
export const puzzleStats = read('puzzle-stats', { rating: 800, solved: 0, failed: 0, streak: 0, bestStreak: 0, rush: 0, survival: 0, seen: [], themes: {}, daily: '' });
export function recordPuzzle({ key, rating, theme, success }) {
  const s = puzzleStats;
  // Những câu đầu điểm đổi nhanh để tìm đúng trình độ.
  const delta = eloChange(s.rating, rating, success ? 1 : 0, s.solved + s.failed < 20 ? 48 : 24);
  s.rating = Math.max(200, s.rating + delta);
  if (success) { s.solved++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak); } else { s.failed++; s.streak = 0; }
  const t = s.themes[theme] ??= [0, 0];
  t[success ? 0 : 1]++;
  s.seen = [...s.seen.filter((k) => k !== key), key].slice(-400);
  write('puzzle-stats', s);
  return delta;
}
export const savePuzzleStats = () => write('puzzle-stats', puzzleStats);

// ---------- Ván đấu ----------
export const profile = read('profile', { rating: 800, win: 0, draw: 0, loss: 0, games: [], missed: {} });
export function recordGame({ pgn, botName, botElo, color, score, reason, plies }) {
  const points = score === '1/2-1/2' ? 0.5 : (score === '1-0') === (color === 'w') ? 1 : 0;
  const delta = eloChange(profile.rating, botElo, points, profile.games.length < 15 ? 40 : 20);
  profile.rating = Math.max(100, profile.rating + delta);
  profile[points === 1 ? 'win' : points ? 'draw' : 'loss']++;
  profile.games = [{ pgn, botName, color, score, points, reason, plies, date: Date.now(), delta }, ...profile.games].slice(0, 60);
  write('profile', profile);
  return delta;
}
export function recordMissed(themes) {
  for (const t of themes) profile.missed[t] = (profile.missed[t] ?? 0) + 1;
  write('profile', profile);
}
