// Ván đấu với máy (hoặc hai người cùng máy). Nước đi được ghi vào state.game như một ván PGN,
// nên danh sách nước, tua lại và phân tích sau ván dùng chung với phần xem lại.
import { Position, START_FEN } from '../src/board.js';
import { toSan } from '../src/pgn.js';
import { gameResult, timeoutResult } from '../src/game.js';
import { moveSound, playSound } from './sound.js';

// weak: engine của dự án nhìn nông và cộng sai số. elo: giới hạn sức của Stockfish.
// ms: thời gian nghĩ; fallback: thời gian cho engine của dự án khi không có Stockfish.
export const LEVELS = [
  { id: 'l1', name: 'Mới chơi', weak: { depth: 1, noise: 260 } },
  { id: 'l2', name: 'Dễ', weak: { depth: 1, noise: 110 } },
  { id: 'l3', name: 'Trung bình', weak: { depth: 2, noise: 60 } },
  { id: 'l4', name: 'Khá', elo: 1500, ms: 400, fallback: 40 },
  { id: 'l5', name: 'Giỏi', elo: 1800, ms: 500, fallback: 120 },
  { id: 'l6', name: 'Cao thủ', elo: 2200, ms: 700, fallback: 400 },
  { id: 'l7', name: 'Kiện tướng', elo: 2700, ms: 1000, fallback: 1200 },
  { id: 'l8', name: 'Tối đa', ms: 1500, fallback: 3000 },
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
export function createPlay({ state, render, think, onTick, onError }) {
  let turnStart = 0;
  let pending = null;
  let timer = null;

  const active = () => !!state.play && !state.play.result;
  const moves = () => state.game.moves;
  const lastFen = () => moves().at(-1)?.fen ?? START_FEN;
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
    if (!active()) return localStorage.removeItem(SAVE_KEY);
    const { color, level, tc, clock } = state.play;
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      color, level, tc,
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
    state.game.headers.Result = result.score;
    state.selected = state.promo = null;
    state.hint = false;
    save();
    playSound('end');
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
    state.hint = false;
    moveSound(entry.san);
    const result = gameResult([START_FEN, ...moves().map((m) => m.fen)]);
    if (result) return finish(result);
    save();
    render();
    next();
  }

  async function next() {
    if (!active() || isHuman(turn()) || pending) return;
    const level = LEVELS.find((l) => l.id === state.play.level);
    const left = remaining(turn());
    const request = { fen: START_FEN, moves: moves().map((m) => m.uci) };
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

  function begin({ color, level, tc, clock, moves: list = [] }) {
    leave();
    const levelName = LEVELS.find((l) => l.id === level).name;
    const name = (c) => (color === 'both' ? (c === 'w' ? 'Trắng' : 'Đen') : c === color ? 'Bạn' : `Máy (${levelName})`);
    const headers = {
      Event: color === 'both' ? 'Hai người cùng máy' : 'Đấu với máy',
      Date: new Date().toLocaleDateString('sv').replaceAll('-', '.'),
      White: name('w'), Black: name('b'), Result: '*',
    };
    if (tc) headers.TimeControl = `${tc.base}+${tc.inc}`;
    state.game = { headers, startFen: START_FEN, moves: [] };
    for (const [uci, time] of list) append(uci, time);
    state.play = { color, level, tc, clock: clock ?? (tc && { w: tc.base * 1000, b: tc.base * 1000 }), result: null };
    Object.assign(state, {
      ply: moves().length, branch: [], selected: null, promo: null, hint: false, view: 'review', flipped: color === 'b',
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
    turn,
    // Máy gặp lỗi giữa chừng: thử lại.
    retry: next,
    takeback() {
      const n = takebackCount();
      if (!n) return;
      cancelThinking();
      moves().length -= n;
      if (state.play.result) {
        state.play.result = null;
        state.game.headers.Result = '*';
        clearInterval(timer);
        timer = setInterval(tick, 100);
      } else if (state.play.clock) {
        // Chốt giờ đã dùng trước khi đổi lượt.
        const mover = n === 1 ? (turn() === 'w' ? 'b' : 'w') : turn();
        state.play.clock[mover] = Math.max(1000, state.play.clock[mover] - (Date.now() - turnStart));
      }
      turnStart = Date.now();
      Object.assign(state, { ply: moves().length, branch: [], selected: null, promo: null, hint: false });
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
