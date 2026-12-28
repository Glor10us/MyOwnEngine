// Dữ liệu người dùng, lưu trong trình duyệt: tiến độ học, câu đố, kho ván, kết quả phân tích.
const read = (key, fallback) => {
  try { return { ...fallback, ...JSON.parse(localStorage.getItem(key)) }; } catch { return { ...fallback }; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; /* hết chỗ lưu thì bỏ qua */ }
};

const expected = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
export const eloChange = (mine, theirs, score, k) => Math.round(k * (score - expected(mine, theirs)));

// ---------- Chuỗi ngày ----------
const dayNumber = (date = new Date()) => Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
export const today = () => dayNumber();
const streak = read('streak', { last: 0, days: 0 });
export function touchStreak() {
  const day = today();
  if (streak.last === day) return;
  streak.days = streak.last === day - 1 ? streak.days + 1 : 1;
  streak.last = day;
  write('streak', streak);
}
export const streakDays = () => (streak.last >= today() - 1 ? streak.days : 0);
// Bảy ngày, bắt đầu từ ngày đầu của chuỗi đang giữ (chuỗi dài hơn thì ô cuối là hôm nay), để số ô sáng khớp với số ngày.
export function week() {
  const now = today(), alive = streakDays() > 0, first = alive ? streak.last - streak.days + 1 : now, start = Math.max(first, now - 6);
  return Array.from({ length: 7 }, (_, i) => {
    const day = start + i;
    return { name: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][(day + 3) % 7], today: day === now, active: alive && day <= streak.last }; // ngày 0 (1/1/1970) là thứ Năm
  });
}

// ---------- Bài học ----------
const lessons = read('lessons', {});
export const isLearned = (id) => !!lessons[id];
export function markLearned(id) { lessons[id] = Date.now(); write('lessons', lessons); touchStreak(); }
export const learnedCount = (prefix) => Object.keys(lessons).filter((id) => id.startsWith(prefix)).length;

// ---------- Câu đố ----------
export const puzzleStats = read('puzzle-stats', { rating: 800, solved: 0, failed: 0, streak: 0, bestStreak: 0, rush: 0, survival: 0, seen: [], themes: {}, daily: 0, history: [] });
export function recordPuzzle({ key, rating, theme, success }) {
  const s = puzzleStats;
  // Những câu đầu điểm đổi nhanh để tìm đúng trình độ.
  const delta = eloChange(s.rating, rating, success ? 1 : 0, s.solved + s.failed < 20 ? 48 : 24);
  s.rating = Math.max(200, s.rating + delta);
  if (success) { s.solved++; s.streak++; s.bestStreak = Math.max(s.bestStreak, s.streak); } else { s.failed++; s.streak = 0; }
  const t = s.themes[theme] ??= [0, 0];
  t[success ? 0 : 1]++;
  s.seen = [...s.seen.filter((k) => k !== key), key].slice(-1500);
  s.history = [...s.history, s.rating].slice(-100);
  write('puzzle-stats', s);
  touchStreak();
  return delta;
}
export const savePuzzleStats = () => write('puzzle-stats', puzzleStats);

// ---------- Ván đấu ----------
export const profile = read('profile', { rating: 800, win: 0, draw: 0, loss: 0, games: [], missed: {}, history: [] });

// color: bên người chơi cầm, null nếu hai người cùng máy. botElo: null thì ván không tính điểm.
// Trả về điểm thay đổi, hoặc null nếu không tính điểm.
export function recordGame({ pgn, title, face, color, score, reason, plies, botElo = null }) {
  const points = score === '1/2-1/2' ? 0.5 : (score === '1-0') === (color === 'w') ? 1 : 0;
  let delta = null;
  if (color && botElo) {
    delta = eloChange(profile.rating, botElo, points, profile.games.filter((g) => g.delta != null).length < 15 ? 40 : 20);
    profile.rating = Math.max(100, profile.rating + delta);
    profile[points === 1 ? 'win' : points ? 'draw' : 'loss']++;
    profile.history = [...profile.history, profile.rating].slice(-100);
  }
  profile.games = [{ pgn, title, face, color, score, points: color ? points : null, reason, plies, date: Date.now(), delta }, ...profile.games].slice(0, 100);
  write('profile', profile);
  touchStreak();
  return delta;
}
export function recordMissed(themes) {
  for (const t of themes) profile.missed[t] = (profile.missed[t] ?? 0) + 1;
  write('profile', profile);
}

// ---------- Kết quả phân tích ----------
const REVIEW_LIMIT = 40;
let reviews = [];
try { reviews = JSON.parse(localStorage.getItem('reviews')) ?? []; } catch { /* dữ liệu hỏng thì bắt đầu lại */ }

export function reviewKey(game, stockfish) {
  const text = `${game.startFen}|${game.moves.map((m) => m.uci).join('')}|${stockfish ? 'sf' : 'tcns'}`;
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  return (a >>> 0).toString(36) + (b >>> 0).toString(36);
}

const packScore = (s) => (s.mate === undefined ? s.cp : `${s.winner}${s.mate}`);
const unpackScore = (v) => (typeof v === 'number' ? { cp: v } : { mate: Number(v.slice(1)), winner: v[0] });
const pack = (e) => [packScore(e.score), e.best, e.pv.slice(0, 8).join(' '), e.depth, (e.lines ?? []).map((l) => [packScore(l.score), l.pv.slice(0, 6).join(' ')])];
const moves = (text) => (text ? text.split(' ') : []);
const unpack = ([score, best, pv, depth, lines]) => ({
  score: unpackScore(score), best, pv: moves(pv), depth,
  ...(lines.length && { lines: lines.map(([s, line]) => ({ score: unpackScore(s), pv: moves(line), depth })) }),
});

// Mã nhận ra một ván trong danh sách mà không cần đọc nước đi; null nếu ván không có.
export const gameId = (headers) => headers.GameId || headers.Link || (/^https?:/.test(headers.Site) ? headers.Site : null);

// accuracy: { w, b }. id: xem gameId.
export function saveReview(key, evals, accuracy, id) {
  const forget = (r) => localStorage.removeItem(`review:${r.key}`);
  reviews = [{ key, accuracy, id }, ...reviews.filter((r) => r.key !== key)];
  reviews.splice(REVIEW_LIMIT).forEach(forget);
  while (!write(`review:${key}`, evals.map(pack)) && reviews.length > 1) forget(reviews.pop());
  write('reviews', reviews);
}
export function loadReview(key) {
  try { return JSON.parse(localStorage.getItem(`review:${key}`))?.map(unpack) ?? null; } catch { return null; }
}
export const reviewedAccuracy = (id) => (id && reviews.find((r) => r.id === id)?.accuracy) || null;

// ---------- Sao lưu ----------
const KEEP = ['prefs', 'streak', 'lessons', 'puzzle-stats', 'profile'];
export const exportData = () => JSON.stringify({ app: 'MyOwnEngine', version: 1, data: Object.fromEntries(KEEP.map((k) => [k, JSON.parse(localStorage.getItem(k))])) });
export function importData(text) {
  const file = JSON.parse(text);
  if (file?.app !== 'MyOwnEngine' || !file.data) throw new Error('Đây không phải tệp sao lưu của MyOwnEngine.');
  for (const key of KEEP) if (file.data[key]) localStorage.setItem(key, JSON.stringify(file.data[key]));
}
export function eraseData() {
  for (const key of Object.keys(localStorage)) localStorage.removeItem(key);
}
