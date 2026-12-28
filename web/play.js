// Ván đang đấu: với máy, hai người cùng máy, hoặc với bạn qua mạng. Nước đi được ghi vào state.game như một ván PGN,
// nên danh sách nước, tua lại và phân tích sau ván dùng chung với phần xem lại.
import { Position, START_FEN } from '../src/board.js';
import { toSan } from '../src/pgn.js';
import { gameResult, timeoutResult } from '../src/game.js';
import { botOf } from './bots.js';
import { moveSound, playSound } from './sound.js';
import { showGame, unselect } from './state.js';

const SAVE_KEY = 'play';
const MIN_THINK_MS = 450;  // máy đi quá nhanh thì khó theo dõi
const REMOTE_GRACE = 5000; // chờ tin từ bên kia trước khi tự xử họ hết giờ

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
export const forgetSavedGame = () => localStorage.removeItem(SAVE_KEY);

// think(bot, request, budget) trả về { promise, cancel }. onMove(entry, color): sau mỗi nước, kể cả nước của người chơi.
export function createPlay({ state, render, think, onTick, onError, onFinish, onTurn, onMove }) {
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
  const left = (color) => state.play.clock[color] - (running() && turn() === color ? Date.now() - turnStart : 0);
  const remaining = (color) => (state.play.clock ? Math.max(0, left(color)) : null);

  function save() {
    if (state.play?.lesson || state.play?.remote) return; // bài luyện và ván qua mạng không đè lên ván đang dở
    if (!active()) return forgetSavedGame();
    const { color, level, tc, clock, helped } = state.play;
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      color, level, tc, helped, startFen: state.game.startFen, headers: state.game.headers, faces: state.faces,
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
    if (left(color) <= (state.play.remote && !isHuman(color) ? -REMOTE_GRACE : 0)) {
      state.play.clock[color] = 0;
      finish(timeoutResult(lastFen(), color));
    } else onTick();
  }

  function finish(result) {
    if (state.play.clock) state.play.clock = { w: remaining('w'), b: remaining('b') };
    cancelThinking();
    clearInterval(timer);
    state.play.result = result;
    state.play.showResult = true;
    Object.assign(state.game.headers, { Result: result.score, Termination: result.reason });
    unselect();
    state.ply = moves().length;
    state.branch = [];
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

  // timeLeft: giờ còn lại do bên kia báo (ván qua mạng), đã tính cả phần cộng thêm.
  function commit(uci, timeLeft = null) {
    const color = turn();
    const follow = atEnd();
    const { clock, tc } = state.play;
    let after = null;
    if (clock) {
      after = timeLeft ?? remaining(color);
      if (after <= 0) return tick();
      if (timeLeft === null) after += tc.inc * 1000;
    }
    const entry = append(uci, clock && clockText(after));
    if (clock) clock[color] = after;
    turnStart = Date.now();
    // Đang tua lại xem nước cũ thì không giật về cuối ván.
    if (follow) state.ply = moves().length;
    Object.assign(state, { selected: null, promo: null, hint: 0 }); // giữ nước đặt trước
    moveSound(entry.san);
    onMove(entry, color);
    const result = gameResult([state.game.startFen, ...moves().map((m) => m.fen)]);
    if (result) return finish(result);
    save();
    render();
    next();
    if (isHuman(turn())) onTurn();
  }

  async function next() {
    if (!active() || state.play.remote || isHuman(turn()) || pending) return;
    const time = remaining(turn());
    const request = { fen: state.game.startFen, moves: moves().map((m) => m.uci) };
    const budget = time === null ? Infinity : time / 25;
    const job = pending = think(botOf(state.play.level), request, budget);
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

  // color: 'w' | 'b' | 'both'. level: bot. remote: ván với người khác qua mạng. lesson: { id, goal, hold } khi luyện một thế cờ.
  // helped: đã đi lại hoặc xem gợi ý. headers: tên và Elo hai bên. faces: { w, b }.
  function begin({ color, level = null, tc = null, clock, moves: list = [], startFen = START_FEN, lesson = null, remote = false, helped = false, headers = {}, faces = {} }) {
    leave();
    const date = new Date().toLocaleDateString('sv').replaceAll('-', '.');
    showGame({
      headers: { Event: 'MyOwnEngine', GameId: Date.now().toString(36), Date: date, ...(tc && { TimeControl: `${tc.base}+${tc.inc}` }), ...headers, Result: '*' }, startFen, moves: [],
    }, { viewer: color === 'both' ? null : color, faces, flipped: color === 'b' });
    delete state.game.headers.Termination;
    for (const [uci, time] of list) append(uci, time);
    state.ply = moves().length;
    state.play = { color, level, tc, clock: clock ?? (tc && { w: tc.base * 1000, b: tc.base * 1000 }), result: null, lesson, remote, helped };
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

  // Số nửa nước phải lùi để lại tới lượt người chơi; 0 nếu chưa có gì để lùi hoặc không được phép.
  function takebackCount() {
    if (!state.play || state.play.remote || state.play.result?.reason.startsWith('hết giờ')) return 0;
    const n = state.play.color === 'both' || !isHuman(turn()) ? 1 : 2;
    return moves().length >= n ? n : 0;
  }

  return {
    begin, leave, active, takebackCount, remaining, running, turn, finish,
    thinking: () => !!pending,
    waiting: () => active() && !isHuman(turn()),
    // Người chơi được đi khi tới lượt mình và đang xem thế mới nhất.
    canMove: () => active() && !pending && atEnd() && isHuman(turn()),
    move: commit,
    // Kết thúc sớm: đạt mục tiêu bài luyện, hai bên thỏa thuận, hoặc bên kia báo kết quả.
    conclude: (result) => { if (active()) finish(result); },
    // Chỉnh đồng hồ theo số liệu của bên kia (ván qua mạng).
    setClock(color, ms) { if (active() && state.play.clock) { state.play.clock[color] = ms; if (turn() === color) turnStart = Date.now(); } },
    takeback() {
      const n = takebackCount();
      if (!n) return;
      cancelThinking();
      state.play.helped = true;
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
      unselect();
      Object.assign(state, { ply: moves().length, branch: [] });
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
