// Ván đấu với máy (hoặc hai người cùng máy). Nước đi được ghi vào state.game như một ván PGN,
// nên danh sách nước, tua lại và phân tích sau ván dùng chung với phần xem lại.
import { Position, START_FEN } from '../src/board.js';
import { toSan } from '../src/pgn.js';
import { gameResult, timeoutResult } from '../src/game.js';
import { moveSound, playSound } from './sound.js';

// Đối thủ máy. weak: engine của dự án nhìn nông và cộng sai số. limit: Elo giới hạn của Stockfish.
// ms: thời gian nghĩ; fallback: thời gian cho engine của dự án khi không có Stockfish.
// elo của bốn bạn đầu là ước lượng từ các trận đấu thử giữa các cấp.
export const LEVELS = [
  { id: 'l1', name: 'Bé Na', face: '🐣', elo: 400, about: 'Mới học luật, hay để quên quân.', weak: { depth: 1, noise: 260 } },
  { id: 'l2', name: 'Cậu Tí', face: '🐢', elo: 750, about: 'Biết ăn quân treo, chưa biết tính xa.', weak: { depth: 1, noise: 110 } },
  { id: 'l2b', name: 'Chị Mai', face: '🐰', elo: 1050, about: 'Chơi vui vẻ, thỉnh thoảng sơ hở.', weak: { depth: 2, noise: 130 } },
  { id: 'l3', name: 'Anh Khoa', face: '🦊', elo: 1350, about: 'Thích gài đòn hai nước.', weak: { depth: 2, noise: 60 } },
  { id: 'l4', name: 'Thầy Lâm', face: '🐼', elo: 1500, limit: 1500, about: 'Chơi chắc, ít khi tặng quân.', ms: 400, fallback: 40 },
  { id: 'l5', name: 'Cô Vân', face: '🦉', elo: 1800, limit: 1800, about: 'Kỳ thủ câu lạc bộ, giỏi chiến thuật.', ms: 500, fallback: 120 },
  { id: 'l6', name: 'Hổ Vằn', face: '🐯', elo: 2200, limit: 2200, about: 'Tấn công không ngừng.', ms: 700, fallback: 400 },
  { id: 'l7', name: 'Rồng Xanh', face: '🐉', elo: 2700, limit: 2700, about: 'Trình độ đại kiện tướng.', ms: 1000, fallback: 1200 },
  { id: 'l8', name: 'Stockfish', face: '🤖', elo: 3200, about: 'Engine hết sức. Chúc may mắn!', ms: 1500, fallback: 3000 },
];

const SAVE_KEY = 'play';
const MIN_THINK_MS = 450; // máy đi quá nhanh thì khó theo dõi

// 62900 -> "0:01:02.9", dạng %clk của Chess.com.
export function clockText(ms) {
  const tenths = Math.max(0, Math.floor(ms / 100));
  const s = Math.floor(tenths / 10);
  const two = (n) => String(n).padStart(2, '0');
  return `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}.${tenths % 10}`;
}

export function savedGame() {
  try {
    const save = JSON.parse(localStorage.getItem(SAVE_KEY));
    return save?.moves?.length ? save : null;
  } catch { return null; }
}

// think(level, request) trả về { promise, cancel }; onTick(clock) chạy khi đồng hồ nhảy.
export function createPlay({ state, render, think, onTick, onError, onFinish, onTurn }) {
  let turnStart = 0;
  let pending = null;
  let timer = null;

  const active = () => !!state.play && !state.play.result;
  const moves = () => state.game.moves;
  const lastFen = () => moves().at(-1)?.fen ?? state.game.startFen;
  const turn = () => lastFen().split(' ')[1];
  const isHuman = (color) => state.play.color === 'both' || state.play.color === color;
  const atEnd = () => state.ply === moves().length;
  // Đồng hồ chỉ chạy sau nước đầu tiên.
  const running = () => active() && !!state.play.clock && moves().length > 0;

  function remaining(color) {
    const { clock } = state.play;
    if (!clock) return null;
    return Math.max(0, clock[color] - (running() && turn() === color ? Date.now() - turnStart : 0));
  }

  function save() {
    if (state.play?.lesson) return; // bài luyện không đè lên ván đang dở
    if (!active()) return localStorage.removeItem(SAVE_KEY);
    const { color, level, tc, clock } = state.play;
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      color, level, tc, startFen: state.game.startFen,
      clock: clock && { w: remaining('w'), b: remaining('b') },
      moves: moves().map((m) => [m.uci, m.clock]),
    }));
  }

  function cancelThinking() {
    pending?.cancel();
    pending = null;
  }

  function tick() {
    if (!running()) return;
    const color = turn();
    if (remaining(color) <= 0) {
      state.play.clock[color] = 0;
      finish(timeoutResult(lastFen(), color));
    } else onTick();
  }

  function finish(result) {
    if (state.play.clock) {
      const left = { w: remaining('w'), b: remaining('b') };
      state.play.clock = left;
    }
    cancelThinking();
    clearInterval(timer);
    state.play.result = result;
    state.play.showResult = true;
    Object.assign(state.game.headers, { Result: result.score, Termination: result.reason });
    state.selected = state.promo = null;
    state.hint = 0;
    save();
    playSound('end');
    onFinish(result);
    render();
  }

  // Ghi một nước vào ván; trả về mục vừa ghi.
  function append(uci, clock = null) {
    const pos = new Position(lastFen());
    const move = pos.parseMove(uci);
    if (!move) throw new Error(`Nước đi không hợp lệ: ${uci}`);
    const entry = { san: toSan(pos, move), uci, clock };
    pos.makeMove(move);
    entry.fen = pos.fen();
    moves().push(entry);
    return entry;
  }

  function commit(uci) {
    const color = turn();
    const follow = atEnd();
    const { clock, tc } = state.play;
    let left = null;
    if (clock) {
      left = remaining(color);
      if (left <= 0) return tick();
      left += tc.inc * 1000;
    }
    const entry = append(uci, clock && clockText(left));
    if (clock) clock[color] = left;
    turnStart = Date.now();
    // Đang tua lại xem nước cũ thì không giật về cuối ván.
    if (follow) state.ply = moves().length;
    state.selected = state.promo = null;
    state.hint = 0;
    moveSound(entry.san);
    const result = gameResult([state.game.startFen, ...moves().map((m) => m.fen)]);
    if (result) return finish(result);
    save();
    render();
    next();
    if (isHuman(turn())) onTurn();
  }

  async function next() {
    if (!active() || isHuman(turn()) || pending) return;
    const level = LEVELS.find((l) => l.id === state.play.level);
    const left = remaining(turn());
    const request = { fen: state.game.startFen, moves: moves().map((m) => m.uci) };
    const budget = left === null ? Infinity : left / 25;
    const job = pending = think(level, request, budget);
    render();
    const wait = new Promise((r) => setTimeout(r, Math.min(MIN_THINK_MS, budget)));
    try {
      const [result] = await Promise.all([job.promise, wait]);
      if (pending !== job) return;
      pending = null;
      commit(result.best);
    } catch (e) {
      if (pending !== job) return;
      pending = null;
      onError(e);
      render();
    }
  }

  // lesson: { id, goal, hold } khi đấu để luyện một thế cờ.
  function begin({ color, level, tc = null, clock, moves: list = [], startFen = START_FEN, lesson = null }) {
    leave();
    const levelName = LEVELS.find((l) => l.id === level).name;
    const name = (c) => (color === 'both' ? (c === 'w' ? 'Trắng' : 'Đen') : c === color ? 'Bạn' : levelName);
    const headers = {
      Event: color === 'both' ? 'Hai người cùng máy' : 'Đấu với máy',
      Date: new Date().toLocaleDateString('sv').replaceAll('-', '.'),
      White: name('w'), Black: name('b'), Result: '*',
    };
    if (tc) headers.TimeControl = `${tc.base}+${tc.inc}`;
    state.game = { headers, startFen, moves: [] };
    state.evals = [];
    state.judged = [];
    for (const [uci, time] of list) append(uci, time);
    state.play = { color, level, tc, clock: clock ?? (tc && { w: tc.base * 1000, b: tc.base * 1000 }), result: null, lesson };
    Object.assign(state, {
      ply: moves().length, branch: [], selected: null, promo: null, hint: 0, view: 'review', flipped: color === 'b',
    });
    turnStart = Date.now();
    timer = setInterval(tick, 100);
    playSound('start');
    render();
    next();
  }

  // Dừng ván đang chơi mà không xử thua; bản lưu vẫn còn để chơi tiếp.
  function leave() {
    if (active()) save();
    cancelThinking();
    clearInterval(timer);
    state.play = null;
  }

  // Số nửa nước phải lùi để lại tới lượt người chơi; 0 nếu chưa có gì để lùi.
  function takebackCount() {
    if (!state.play || state.play.result?.reason.startsWith('hết giờ')) return 0;
    const n = state.play.color === 'both' || !isHuman(turn()) ? 1 : 2;
    return moves().length >= n ? n : 0;
  }

  return {
    begin, leave, active, takebackCount, remaining, running,
    thinking: () => !!pending,
    // Người chơi được đi khi tới lượt mình và đang xem thế mới nhất.
    canMove: () => active() && !pending && atEnd() && isHuman(turn()),
    move: commit,
    // Kết thúc sớm một bài luyện khi đã đạt mục tiêu.
    conclude: (result) => { if (active()) finish(result); },
    turn,
    // Máy gặp lỗi giữa chừng: thử lại.
    retry: next,
    takeback() {
      const n = takebackCount();
      if (!n) return;
      cancelThinking();
      moves().length -= n;
      state.evals.length = Math.min(state.evals.length, moves().length + 1);
      state.judged.length = Math.min(state.judged.length, moves().length);
      if (state.play.result) {
        state.play.result = null;
        state.game.headers.Result = '*';
        delete state.game.headers.Termination;
        clearInterval(timer);
        timer = setInterval(tick, 100);
      } else if (state.play.clock) {
        // Chốt giờ đã dùng trước khi đổi lượt.
        const mover = n === 1 ? (turn() === 'w' ? 'b' : 'w') : turn();
        state.play.clock[mover] = Math.max(1000, state.play.clock[mover] - (Date.now() - turnStart));
      }
      turnStart = Date.now();
      Object.assign(state, { ply: moves().length, branch: [], selected: null, promo: null, hint: 0 });
      save();
      render();
      next();
    },
    resign() {
      if (!active()) return;
      const loser = state.play.color === 'both' ? turn() : state.play.color;
      finish({ score: loser === 'w' ? '0-1' : '1-0', reason: 'đầu hàng' });
    },
  };
}
