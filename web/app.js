import { Position, START_FEN } from '../src/board.js';
import { parsePgn, toPgn, toSan, uciLineToSan } from '../src/pgn.js';
import { THEMES, moveTactics, tacticsIn } from '../src/tactics.js';
import { themesOfMistake } from '../src/coach.js';
import { inBook, openingOf } from '../src/openings.js';
import { coachView, fenAt, opportunity } from './coach-view.js';
import { createDrill } from './drill.js';
import { createLearn } from './learn.js';
import { markLearned, profile, recordGame, recordMissed } from './store.js';
import { createPlay, savedGame, LEVELS, clockText } from './play.js';
import { moveSound, soundEnabled, setSound } from './sound.js';
import { CLASSES, winPercent, formatScore, judgeMove } from '../src/analysis.js';

const $ = (id) => document.getElementById(id);
const SVG = 'http://www.w3.org/2000/svg';
const LETTERS = ' PNBRQK';
const PIECE_VALUE = [0, 1, 3, 3, 5, 9, 0];
// Chỉ những loại này được đánh dấu trong danh sách nước và trên biểu đồ.
const NOTABLE = new Set(['inaccuracy', 'mistake', 'blunder']);

// Bộ quân đang chọn: "tcns" (vẽ riêng) hoặc "classic" (cburnett).
let pieceSet = localStorage.getItem('piece-set') === 'classic' ? 'classic' : 'tcns';
const pieceSrc = (name) => `web/pieces/${pieceSet === 'tcns' ? 'tcns/' : ''}${name}.svg`;
const pieceImg = (color, type, className = '') =>
  el('img', { src: pieceSrc(color + LETTERS[type]), className, alt: LETTERS[type], draggable: false });
const icon = (kind) => el('span', { className: `icon k-${kind}`, textContent: CLASSES[kind].mark });

const state = {
  game: null,          // kết quả parsePgn
  ply: 0,              // số nửa nước đã đi trong biến chính
  branch: [],          // nước đi thử, tính từ ply
  flipped: false,
  selected: null,
  evals: [],           // đánh giá từng thế của biến chính
  judged: [],          // phân loại từng nước
  analyzing: false,
  games: [],
  hint: 0,             // 0: tắt, 1: chỉ nói quân nào, 2: hiện mũi tên
  drill: null,         // bài đang luyện, xem drill.js
  lesson: null,        // bài chiến lược đang xem
  premove: null,       // { from, to } đi trước khi máy đang nghĩ
  view: 'import',      // 'import' | 'review'
  play: null,          // ván đang đấu, xem play.js
  promo: null,         // { from, to } đang chờ chọn quân phong cấp
  marks: new Set(),    // ô ("e4") và mũi tên ("e2e4") vẽ bằng chuột phải
};

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// ---------- Engine ----------

function createWorker() {
  const worker = new Worker(new URL('./analysis-worker.js', import.meta.url), { type: 'module' });
  let pending = null, nextId = 0;
  worker.onmessage = ({ data }) => { if (pending?.id === data.id) pending.resolve(data.result); };
  worker.onerror = (e) => pending?.reject(new Error(e.message || 'Engine gặp lỗi'));
  return {
    evaluate(request) {
      return new Promise((resolve, reject) => {
        pending = { id: ++nextId, resolve, reject };
        worker.postMessage({ ...request, id: nextId });
      });
    },
    terminate: () => worker.terminate(),
  };
}

// Cùng giao diện với createWorker, nhưng Stockfish chạy ở máy chủ.
function createRemote(live = false) {
  const controller = new AbortController();
  return {
    async evaluate(request) {
      const send = () => fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...request, live }),
        signal: controller.signal,
      });
      // Phân tích lặp lại được, nên rớt kết nối thì gửi lại một lần.
      const res = await send().catch((e) => {
        if (controller.signal.aborted) throw e;
        return send();
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      return data.result;
    },
    terminate: () => controller.abort(),
  };
}

// Bản đăng web (tools/build-web.js) không có máy chủ riêng: Stockfish chạy bằng WASM trong trình duyệt.
const HOSTED = 'hosted' in document.documentElement.dataset;
let wasmPool = null;

function createWasm() {
  const controller = new AbortController();
  return {
    evaluate: (request) => wasmPool.analyze(request, { signal: controller.signal }),
    terminate: () => controller.abort(),
  };
}

const createStockfish = (live) => (HOSTED ? createWasm() : createRemote(live));
const engineKind = () => $('engine-kind').value;
const createEngine = (live) => (engineKind() === 'stockfish' ? createStockfish(live) : createWorker());
let remoteWorkers = 1;

let pool = [];       // worker phân tích cả ván
let live = null;     // worker đánh giá thế đang xem
let liveTicket = 0;
let liveKey = null;  // thế mà worker `live` đang hoặc đã tính
const liveCache = new Map();

// Chế độ "thông minh": lượt nhanh cho mọi thế, lượt sâu cho thế quan trọng.
const QUICK_MS = 500;
const DEEP_MS = 3000;
const DEEP_MOVES = 16;  // giới hạn để ván nhiều biến động không bị chậm
const PREVIEW_MS = 300; // điểm sơ bộ khi xem một thế chưa phân tích

function stopAnalysis() {
  if (state.analyzing) setStatus('');
  pool.forEach((w) => w.terminate());
  pool = [];
  state.analyzing = false;
  $('progress').hidden = true;
}

async function analyzeGame() {
  if (state.analyzing) { stopAnalysis(); render(); return; }
  const game = state.game;
  stopAnalysis();
  stopLive();
  state.analyzing = true;
  state.evals = [];
  state.judged = [];
  state.missed = {};

  const smart = $('speed').value === 'smart';
  const uci = game.moves.map((m) => m.uci);
  const total = uci.length + 1;
  $('progress').hidden = false;

  const limit = engineKind() === 'stockfish' ? remoteWorkers : Math.min(6, (navigator.hardwareConcurrency || 2) - 1);
  const size = Math.max(1, Math.min(limit, total));
  const workers = pool = Array.from({ length: size }, () => createEngine(false));
  // Đánh giá các thế trong `indices`, đi từ cuối ván về đầu để bảng băm tái sử dụng được kết quả phía sau.
  const runPass = async (indices, movetime) => {
    const queue = [...indices];
    let done = 0;
    $('progress').value = 0;
    await Promise.all(workers.map(async (worker) => {
      while (queue.length && pool === workers) {
        const i = queue.pop();
        const result = await worker.evaluate({ fen: game.startFen, moves: uci.slice(0, i), movetime });
        if (pool !== workers) return;
        state.evals[i] = result;
        judgeAround(i);
        $('progress').value = ++done / indices.length;
        render();
      }
    }));
  };
  render();
  try {
    await runPass([...Array(total).keys()], smart ? QUICK_MS : Number($('speed').value));
    if (smart && pool === workers) {
      // Lượt 2: tính sâu lại thế trước và sau những nước mất nhiều điểm nhất.
      const critical = new Set();
      state.judged
        .map((j, k) => ({ k, loss: j.loss }))
        .filter((j) => j.loss >= 5)
        .sort((a, b) => b.loss - a.loss)
        .slice(0, DEEP_MOVES)
        .forEach(({ k }) => critical.add(k).add(k + 1));
      if (critical.size) {
        setStatus(`Đang tính kỹ lại ${critical.size} thế quan trọng…`);
        await runPass([...critical].sort((a, b) => a - b), DEEP_MS);
        if (pool === workers) setStatus('');
      }
    }
  } catch (e) {
    if (pool === workers) setStatus(e.message, true);
  }
  if (pool === workers) {
    stopAnalysis();
    summarizeMistakes();
    render();
  }
}

// Gom chủ đề của các nước sai để gợi ý bài luyện. Có người xem thì chỉ tính bên họ (bên dưới bàn).
function summarizeMistakes() {
  const side = state.flipped ? 'b' : 'w', missed = {};
  state.judged.forEach((j, k) => {
    if (!['mistake', 'blunder'].includes(j?.kind) || moverOf(k) !== side) return;
    const themes = themesOfMistake({ fen: fenAt(state.game, k), uci: state.game.moves[k].uci, before: state.evals[k], after: state.evals[k + 1] });
    for (const t of themes) missed[t] = (missed[t] ?? 0) + 1;
  });
  if (state.judged.filter(Boolean).length === state.game.moves.length) recordMissed(Object.keys(missed));
  state.missed = missed;
}

// Nước thứ i (0..) phân loại được khi đã có đánh giá thế i và i+1.
function judgeAround(i) {
  for (const k of [i - 1, i]) {
    const before = state.evals[k], after = state.evals[k + 1];
    if (!before || !after || !state.game.moves[k]) continue;
    const mover = moverOf(k);
    const judged = judgeMove(before.score, after.score, mover, state.game.moves[k].uci === before.best);
    const fen = k ? state.game.moves[k - 1].fen : startFen();
    state.judged[k] = new Position(fen).legalMoves().length === 1 ? { kind: 'forced', loss: 0, accuracy: 100 }
      : { ...judged, kind: specialKind(k, fen, judged, before, after) };
  }
}

// Nâng hạng: nước theo sách, và nước thí quân đúng lúc thế cờ chưa ngã ngũ.
function specialKind(k, fen, judged, before, after) {
  const move = state.game.moves[k];
  if (k < 24 && judged.loss < 8 && state.game.startFen === START_FEN && inBook(move.fen) && (k === 0 || inBook(fen))) return 'book';
  const win = (score) => (moverOf(k) === 'w' ? winPercent(score) : 100 - winPercent(score));
  if (judged.loss < 2 && win(before.score) < 97 && win(after.score) > 50 && moveTactics(fen, move.uci).some((t) => t.type === 'sacrifice')) return 'brilliant';
  return judged.kind;
}

// Coach chấm lần lượt các thế của ván đang đấu, chạy nền trong lúc hai bên nghĩ.
const COACH_MS = 250;
let coachJob = null;
async function coachLoop() {
  if (coachJob || !play.active() || !$('coach-on').checked) return;
  const game = state.game;
  const missing = () => {
    const n = game.moves.length;
    for (let i = Math.max(0, n - 3); i <= n; i++) if (!state.evals[i]) return i;
    return -1;
  };
  if (missing() < 0) return;
  const job = coachJob = createEngine(true);
  try {
    while (state.game === game && play.active()) {
      const i = missing();
      if (i < 0) break;
      const moves = game.moves.slice(0, i).map((m) => m.uci);
      const result = await job.evaluate({ fen: game.startFen, moves, movetime: COACH_MS });
      // Người chơi có thể đã đi lại hoặc bỏ ván trong lúc chờ.
      if (state.game !== game || !result) break;
      if (moves.some((u, k) => game.moves[k]?.uci !== u)) continue;
      state.evals[i] = result;
      judgeAround(i);
      if (!checkHold(i, result)) render();
    }
  } catch { /* coach lỗi thì ván đấu vẫn tiếp tục */ } finally {
    job.terminate();
    if (coachJob === job) coachJob = null;
  }
}

// Bài thủ hòa: qua đủ số nước mà thế vẫn vững thì đạt.
function checkHold(i, { score }) {
  const { lesson, color } = state.play;
  if (!lesson?.hold || i !== state.game.moves.length || i < lesson.hold * 2) return false;
  const enemy = color === 'w' ? 100 - winPercent(score) : winPercent(score);
  if (enemy > 70) return false;
  play.conclude({ score: '1/2-1/2', reason: `giữ vững ${lesson.hold} nước` });
  return true;
}

function stopLive() {
  liveTicket++;
  live?.terminate();
  live = null;
  liveKey = null;
}

// Đánh giá thế đang xem nếu chưa có sẵn từ lần phân tích cả ván.
async function evaluateCurrent(request, key) {
  if (liveKey === key) return; // đang tính đúng thế này rồi
  stopLive();
  if (state.analyzing) return;
  liveKey = key;
  const ticket = liveTicket;
  const worker = live = createEngine(true);
  const full = $('speed').value === 'smart' ? DEEP_MS : Math.max(600, Number($('speed').value));
  try {
    // Hiện điểm sơ bộ trước, rồi mới tính sâu.
    for (const movetime of [PREVIEW_MS, full]) {
      const result = await worker.evaluate({ ...request, movetime });
      if (ticket !== liveTicket) return;
      liveCache.set(key, { ...result, partial: movetime !== full && !!result.best });
      render();
    }
  } catch (e) {
    if (ticket === liveTicket) setStatus(e.message, true);
  }
}

// Đổi engine thì bỏ hết đánh giá cũ để không trộn số liệu hai engine.
function resetAnalysis() {
  stopAnalysis();
  stopLive();
  liveCache.clear();
  state.evals = [];
  state.judged = [];
}

// ---------- Trạng thái thế cờ ----------

const startFen = () => state.game?.startFen ?? START_FEN;
const moverOf = (k) => ((startFen().split(' ')[1] === 'w') === (k % 2 === 0) ? 'w' : 'b');
const mainUci = () => (state.game?.moves.slice(0, state.ply) ?? []).map((m) => m.uci);
const currentUci = () => [...mainUci(), ...state.branch];

function currentPosition() {
  const pos = new Position(startFen());
  for (const uci of currentUci()) pos.makeMove(pos.parseMove(uci));
  return pos;
}

function go(ply) {
  const forward = state.game && ply === state.ply + 1 && !state.branch.length && state.game.moves[state.ply];
  if (forward) moveSound(forward.san);
  state.promo = null;
  if (!state.game) { state.branch = []; render(); return; }
  state.ply = Math.max(0, Math.min(state.game.moves.length, ply));
  state.branch = [];
  state.selected = null;
  state.hint = 0;
  render();
}

function step(delta) {
  state.hint = 0;
  if (state.branch.length && delta < 0) { state.branch.pop(); state.selected = null; render(); }
  else go(state.ply + delta);
}

// Đang đấu thì chỉ được đi khi tới lượt; xem lại ván thì đi thử thoải mái.
const movable = () => (play.active() ? play.canMove() : drill.practicing() ? drill.canMove() : true);

// Đang chờ máy đi thì được đặt trước một nước.
const canPremove = () => play.active() && play.thinking() && state.play.color !== 'both' && state.ply === state.game.moves.length;
function premoveTargets(from) {
  const pos = currentPosition();
  pos.side ^= 1;
  return pos.generate().filter((m) => (m & 127) === from).map((m) => (m >> 7) & 127);
}

// Đi nước từ `from` tới `to` nếu hợp lệ. Phong cấp mà chưa chọn quân thì mở bảng chọn.
function tryMove(from, to, promo = '') {
  if (canPremove()) {
    if (!premoveTargets(from).includes(to)) return false;
    state.premove = { from, to };
    state.selected = null;
    render();
    return true;
  }
  if (!movable()) return false;
  const pos = currentPosition();
  const found = pos.legalMoves().filter((m) => (m & 127) === from && ((m >> 7) & 127) === to).map((m) => pos.toUci(m));
  if (!found.length) return false;
  if (found.length > 1 && !promo) {
    state.promo = { from, to };
    state.selected = null;
    render();
    return true;
  }
  const uci = found.find((u) => u.slice(4) === promo);
  state.selected = state.promo = null;
  state.hint = 0;
  stopPlaying();
  if (play.active()) { play.move(uci); return true; }
  if (drill.practicing()) { drill.move(uci); return true; }
  if (!state.branch.length && state.game?.moves[state.ply]?.uci === uci) go(state.ply + 1);
  else {
    moveSound(toSan(pos, pos.parseMove(uci)));
    state.branch.push(uci);
    render();
  }
  return true;
}

// ---------- Bấm và kéo quân ----------

let drag = null; // { from, pointerId, ghost, wasSelected }

function squareAt(x, y) {
  const box = $('board').getBoundingClientRect();
  const col = Math.floor(((x - box.left) / box.width) * 8);
  const row = Math.floor(((y - box.top) / box.height) * 8);
  if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
  return state.flipped ? row * 16 + 7 - col : (7 - row) * 16 + col;
}

function moveGhost(e) {
  drag.ghost.style.left = `${e.clientX}px`;
  drag.ghost.style.top = `${e.clientY}px`;
}

function endDrag() {
  drag.ghost.remove();
  drag = null;
}

let markFrom = -1; // ô bắt đầu khi giữ chuột phải

function toggleMark(from, to) {
  const key = from === to ? nameOf(from) : nameOf(from) + nameOf(to);
  if (!state.marks.delete(key)) state.marks.add(key);
  render();
}

function onPointerDown(e) {
  const sq = squareAt(e.clientX, e.clientY);
  if (e.button === 2) markFrom = sq;
  if (e.button !== 0 || drag || sq < 0) return;
  e.preventDefault();
  state.marks.clear();
  state.premove = null;
  if (state.promo) { state.promo = null; render(); return; }
  if (state.selected !== null && tryMove(state.selected, sq)) return;

  const pos = currentPosition();
  const canLift = canPremove() ? !!pos.sq[sq] && (pos.sq[sq] >> 3) !== pos.side : movable() && pos.legalMoves().some((m) => (m & 127) === sq);
  const wasSelected = state.selected === sq;
  state.selected = canLift ? sq : null;
  if (canLift) {
    // Quân bay theo con trỏ là một bản riêng, nên bàn cờ vẽ lại giữa chừng cũng không làm đứt thao tác kéo.
    const p = pos.sq[sq];
    const ghost = pieceImg(p >> 3 ? 'b' : 'w', p & 7, 'drag-piece');
    ghost.style.width = ghost.style.height = `${$('board').getBoundingClientRect().width / 8}px`;
    document.body.append(ghost);
    drag = { from: sq, pointerId: e.pointerId, ghost, wasSelected };
    moveGhost(e);
  }
  render();
}

function onPointerUp(e) {
  if (e.button === 2 && markFrom >= 0) {
    const sq = squareAt(e.clientX, e.clientY);
    if (sq >= 0) toggleMark(markFrom, sq);
    markFrom = -1;
    return;
  }
  if (e.pointerId !== drag?.pointerId) return;
  const { from, wasSelected } = drag;
  const to = squareAt(e.clientX, e.clientY);
  endDrag();
  skipAnimation = true; // quân đã được kéo tới nơi
  if (to !== from && tryMove(from, to)) return;
  skipAnimation = false;
  // Bấm lần nữa vào quân đang chọn thì bỏ chọn; thả ra ngoài thì quân về chỗ cũ, vẫn đang chọn.
  if (to === from && wasSelected) state.selected = null;
  render();
}

$('board').addEventListener('pointerdown', onPointerDown);
$('board-wrap').addEventListener('contextmenu', (e) => e.preventDefault());
window.addEventListener('pointermove', (e) => { if (e.pointerId === drag?.pointerId) moveGhost(e); });
window.addEventListener('pointerup', onPointerUp);
window.addEventListener('pointercancel', (e) => {
  if (e.pointerId !== drag?.pointerId) return;
  endDrag();
  render();
});

// ---------- Vẽ ----------

const squareOf = (name) => (name.charCodeAt(0) - 97) + (Number(name[1]) - 1) * 16;

const nameOf = (sq) => String.fromCharCode(97 + (sq & 7)) + ((sq >> 4) + 1);

// ---------- Hiệu ứng trượt quân ----------

const SLIDE_MS = 160;
let shownMoves = [];      // dãy nước ở lần vẽ trước, để biết vừa đi hay vừa lùi
let slides = [];          // [{ from, to, start }]
let skipAnimation = false;
let focus = -1;           // đòn đang được chọn trong danh sách
let tacticsOn = localStorage.getItem('tactics') !== 'off';

function updateSlides(moves) {
  const same = (n) => moves.slice(0, n).every((u, i) => u === shownMoves[i]);
  const forward = moves.length === shownMoves.length + 1 && same(shownMoves.length);
  const back = moves.length === shownMoves.length - 1 && same(moves.length);
  const changed = moves.length !== shownMoves.length || !same(moves.length);
  if (changed) {
    focus = -1;
    state.marks.clear();
    slides = [];
    const uci = forward ? moves.at(-1) : back ? shownMoves.at(-1) : null;
    if (uci && !skipAnimation) {
      const pair = [squareOf(uci.slice(0, 2)), squareOf(uci.slice(2, 4))];
      const start = performance.now();
      slides.push({ from: pair[back ? 1 : 0], to: pair[back ? 0 : 1], start });
    }
    skipAnimation = false;
    shownMoves = moves;
  }
  slides = slides.filter((s) => performance.now() - s.start < SLIDE_MS);
}

// Bàn cờ được vẽ lại liên tục nên hiệu ứng phải chạy tiếp từ đúng thời điểm đang dở.
function animatePiece(img, cell, sq) {
  const slide = slides.find((s) => s.to === sq);
  if (!slide) return;
  const [x1, y1] = screen(slide.from), [x2, y2] = screen(sq);
  cell.classList.add('moving');
  img.animate(
    [{ transform: `translate(${(x1 - x2) * 100}%, ${(y1 - y2) * 100}%)` }, { transform: 'none' }],
    { duration: SLIDE_MS, easing: 'ease-out' },
  ).currentTime = performance.now() - slide.start;
}

// Toạ độ (cột, hàng) trên màn hình.
function screen(sq) {
  const f = sq & 7, r = sq >> 4;
  return state.flipped ? [7 - f, r] : [f, 7 - r];
}

// Ô và mũi tên minh họa: bài học đang xem, hoặc đòn đang có trên bàn.
function currentShapes() {
  if (state.lesson && !state.branch.length) return { squares: state.lesson.marks, arrows: state.lesson.arrows.map((a) => [a, 'rgba(110, 170, 60, .85)']) };
  const strong = shownTactics.filter((t, i) => (focus >= 0 ? i === focus : i < 2 && t.weight >= 150));
  const color = (t) => (t.by === viewerSide() ? 'rgba(90, 160, 50, .75)' : 'rgba(215, 60, 50, .7)');
  return { squares: focus >= 0 && strong[0] ? strong[0].squares : [], arrows: strong.flatMap((t) => t.arrows.map((a) => [a, color(t)])) };
}

function renderBoard(pos, lastMove, judged, shapes) {
  const from = lastMove ? squareOf(lastMove.slice(0, 2)) : -1;
  const to = lastMove ? squareOf(lastMove.slice(2, 4)) : -1;
  const targets = new Set(
    state.selected === null ? [] : canPremove() ? premoveTargets(state.selected) : pos.legalMoves().filter((m) => (m & 127) === state.selected).map((m) => (m >> 7) & 127),
  );
  const checked = pos.inCheck() ? pos.kingSq[pos.side] : -1;
  const lifted = drag?.from ?? state.promo?.from;
  const cells = [];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const f = state.flipped ? 7 - x : x, r = state.flipped ? y : 7 - y;
      const sq = r * 16 + f;
      const cell = el('div', { className: `sq ${(f + r) % 2 ? 'light' : 'dark'}` });
      if (sq === from || sq === to) cell.classList.add('last');
      if (sq === state.selected) cell.classList.add('selected');
      if (targets.has(sq)) cell.classList.add('target');
      if (sq === checked) cell.classList.add('check');
      if (state.marks.has(nameOf(sq))) cell.classList.add('marked');
      if (shapes.squares.includes(nameOf(sq))) cell.classList.add('lesson-mark');
      if (state.premove && (sq === state.premove.from || sq === state.premove.to)) cell.classList.add('premove');
      const p = pos.sq[sq];
      if (p) {
        cell.classList.add('occupied');
        const img = pieceImg(p >> 3 ? 'b' : 'w', p & 7, lifted === sq ? 'piece lifted' : 'piece');
        cell.append(img);
        animatePiece(img, cell, sq);
      }
      if (x === 0) cell.append(el('span', { className: 'coord rank', textContent: r + 1 }));
      if (y === 7) cell.append(el('span', { className: 'coord file', textContent: 'abcdefgh'[f] }));
      if (sq === to && judged) {
        cell.append(el('span', { className: `badge k-${judged.kind}`, textContent: CLASSES[judged.kind].mark }));
      }
      cells.push(cell);
    }
  }
  $('board').replaceChildren(...cells);
}

// Mũi tên gợi ý (xanh) và mũi tên người dùng vẽ (cam).
function renderArrows(best, shapes) {
  const drawn = shapes.arrows.map(([a, color]) => arrow(a, color));
  drawn.push(... [...state.marks].filter((m) => m.length === 4).map((m) => arrow(m, 'rgba(255, 170, 0, .8)')));
  $('arrows').replaceChildren(...drawn, ...(best ? [arrow(best, 'rgba(30, 130, 230, .75)')] : []));
}

function arrow(uci, color) {
  const [x1, y1] = screen(squareOf(uci.slice(0, 2))).map((v) => v + 0.5);
  const [x2, y2] = screen(squareOf(uci.slice(2, 4))).map((v) => v + 0.5);
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  const bx = x2 - ux * 0.4, by = y2 - uy * 0.4;
  const shape = document.createElementNS(SVG, 'path');
  const w = 0.09, h = 0.24;
  shape.setAttribute('d', `M${x1 - uy * w},${y1 + ux * w} L${bx - uy * w},${by + ux * w} L${bx - uy * h},${by + ux * h} ` +
    `L${x2},${y2} L${bx + uy * h},${by - ux * h} L${bx + uy * w},${by - ux * w} L${x1 + uy * w},${y1 - ux * w} Z`);
  shape.setAttribute('fill', color);
  return shape;
}

// Bảng chọn quân phong cấp, xếp dọc từ ô phong cấp vào giữa bàn.
function renderPromo(pos) {
  $('promo').hidden = !state.promo;
  if (!state.promo) return;
  const { from, to } = state.promo;
  const [x, y] = screen(to);
  const color = pos.side ? 'b' : 'w';
  const choices = [5, 2, 4, 3].map((type) => {
    const button = el('button', { type: 'button', title: ['', '', 'Mã', 'Tượng', 'Xe', 'Hậu'][type] }, pieceImg(color, type));
    button.onclick = () => tryMove(from, to, LETTERS[type].toLowerCase());
    return button;
  });
  if (y) choices.reverse();
  $('promo').style.left = `${x * 12.5}%`;
  $('promo').style.top = y ? '50%' : '0';
  $('promo').replaceChildren(...choices);
}

function lessonPassed({ lesson, result, color }) {
  const won = result.score === (color === 'w' ? '1-0' : '0-1');
  return won || (lesson.goal === 'draw' && result.score === '1/2-1/2');
}

const resultTitle = ({ score }) => {
  if (state.play.lesson) return lessonPassed(state.play) ? 'Đạt! 🎉' : 'Chưa đạt, thử lại nhé';
  if (score === '1/2-1/2') return 'Hòa';
  const winner = score === '1-0' ? 'w' : 'b';
  if (state.play.color === 'both') return winner === 'w' ? 'Trắng thắng!' : 'Đen thắng!';
  return winner === state.play.color ? 'Bạn thắng!' : 'Bạn thua';
};

function renderResult() {
  const show = !!state.play?.result && state.play.showResult && state.view === 'review';
  $('result').hidden = !show;
  if (!show) return;
  const { result } = state.play;
  const close = el('button', { type: 'button', className: 'ghost close', textContent: '✕', title: 'Đóng' });
  close.onclick = () => { state.play.showResult = false; render(); };
  const review = el('button', { type: 'button', className: 'primary', textContent: 'Xem lại ván' });
  review.onclick = () => $('review-game').click();
  const again = el('button', { type: 'button', textContent: 'Đấu lại' });
  again.onclick = () => play.begin({ color: state.play.color, level: state.play.level, tc: state.play.tc, startFen: state.game.startFen, lesson: state.play.lesson });
  $('result').replaceChildren(close,
    el('h2', { textContent: resultTitle(result) }), el('p', { textContent: `${result.score.replaceAll('1/2', '½')} · ${result.reason}${state.play.delta === undefined ? '' : ` · điểm ${profile.rating} (${state.play.delta >= 0 ? '+' : ''}${state.play.delta})`}` }), review, again);
}

function renderEvalBar(score) {
  const percent = score ? winPercent(score) : 50;
  $('evalbar').classList.toggle('flipped', state.flipped);
  $('evalfill').style.height = `${percent}%`;
  const label = $('evaltext');
  label.textContent = score ? formatScore(score).replace(/^[+-]/, '').replace(/(\.\d)\d$/, '$1') : '';
  // Chữ nằm ở đầu thanh của bên đang hơn.
  const whiteAhead = percent >= 50;
  label.classList.toggle('top', whiteAhead === state.flipped);
  label.classList.toggle('on-dark', !whiteAhead);
}

// "0:01:02.9" -> "1:02"; dưới 20 giây thì giữ phần mười.
function formatClock(text) {
  const [h, m, s] = text.split(':').map(Number);
  if (h) return `${h}:${String(m).padStart(2, '0')}:${String(Math.floor(s)).padStart(2, '0')}`;
  const seconds = m === 0 && s < 20 ? s.toFixed(1) : String(Math.floor(s));
  return `${m}:${seconds.padStart(seconds.includes('.') ? 4 : 2, '0')}`;
}

function clockOf(color) {
  if (!state.game) return '';
  if (state.play?.clock && state.ply === state.game.moves.length) return formatClock(clockText(play.remaining(color)));
  for (let k = state.ply - 1; k >= 0; k--) {
    if (moverOf(k) === color && state.game.moves[k].clock) return formatClock(state.game.moves[k].clock);
  }
  const base = Number(state.game.headers.TimeControl?.split('+')[0]);
  if (!base || !state.game.moves.some((m) => m.clock)) return '';
  return formatClock(`${Math.floor(base / 3600)}:${Math.floor(base / 60) % 60}:${base % 60}`);
}

function countPieces(pos) {
  const counts = [Array(7).fill(0), Array(7).fill(0)];
  for (const p of pos.sq) if (p) counts[p >> 3][p & 7]++;
  return counts;
}

// Mặt của đối thủ máy, nếu bên `color` là máy.
function avatarOf(color) {
  if (!state.play || state.play.color === 'both' || state.play.color === color) return null;
  return el('div', { className: 'avatar-box face', textContent: LEVELS.find((l) => l.id === state.play.level).face });
}

// Kết quả ghi trong ván: còn nguyên khi đóng bảng báo, xem lại hay mở ván cũ. null nếu ván chưa xong.
const REASONS = [[/checkmate/i, 'chiếu hết'], [/resign/i, 'đầu hàng'], [/on time|time forfeit/i, 'hết giờ'], [/abandon/i, 'bỏ ván'],
  [/repetition/i, 'lặp lại ba lần'], [/stalemate/i, 'hết nước đi'], [/agreement/i, 'thỏa thuận hòa'], [/insufficient/i, 'không đủ quân chiếu hết'], [/50/, 'luật 50 nước']];
function outcome() {
  const h = state.game?.headers;
  const points = { '1-0': ['1', '0'], '0-1': ['0', '1'], '1/2-1/2': ['½', '½'] }[h?.Result];
  if (!points) return null;
  const term = h.Termination ?? '';
  // Ván tự chơi ghi sẵn lý do tiếng Việt; ván tải về ghi tiếng Anh.
  const reason = /[^\x00-\x7f]/.test(term) ? term : REASONS.find(([re]) => re.test(term))?.[1];
  const who = points[0] === '½' ? 'Hòa' : `${points[0] === '1' ? h.White || 'Trắng' : h.Black || 'Đen'} thắng`;
  return { white: points[0], black: points[1], score: points.join('-'), text: reason ? `${who} · ${reason}` : who };
}

function renderPlayers(pos) {
  const end = outcome();
  const h = state.game?.headers ?? {};
  const start = countPieces(new Position(startFen())), now = countPieces(pos);
  const material = (side) => now[side].reduce((sum, n, type) => sum + n * PIECE_VALUE[type], 0);

  const info = (color) => {
    const mine = color === 'w' ? 0 : 1, theirs = 1 - mine;
    const name = (color === 'w' ? h.White : h.Black) || (color === 'w' ? 'Trắng' : 'Đen');
    const elo = color === 'w' ? h.WhiteElo : h.BlackElo;
    // Quân đối phương đã mất, và phần hơn vật chất.
    const captured = el('div', { className: 'captured' });
    for (let type = 1; type <= 5; type++) {
      const lost = Math.max(0, start[theirs][type] - now[theirs][type]);
      for (let i = 0; i < lost; i++) captured.append(pieceImg(theirs ? 'b' : 'w', type, i ? '' : 'group'));
    }
    const lead = material(mine) - material(theirs);
    if (lead > 0) captured.append(el('b', { textContent: `+${lead}` }));

    const clock = clockOf(color);
    return [
      avatarOf(color) ?? el('img', { className: 'avatar-box', src: pieceSrc(`${color}P`), alt: '' }),
      el('div', { className: 'who' },
        el('div', { className: 'name' }, name, ...(elo ? [el('span', { textContent: ` (${elo})` })] : [])),
        captured),
      ...(end ? [el('b', { className: `points ${{ 1: 'won', 0: 'lost' }[color === 'w' ? end.white : end.black] ?? ''}`, textContent: color === 'w' ? end.white : end.black })] : []),
      ...(clock ? [el('div', { className: `clock ${play.running() && play.turn() === color ? 'running' : ''}`, textContent: clock, id: `clock-${color}` })] : []),
    ];
  };
  $('player-top').replaceChildren(...info(state.flipped ? 'w' : 'b'));
  $('player-bottom').replaceChildren(...info(state.flipped ? 'b' : 'w'));
}

function renderMoves() {
  const moves = state.game?.moves ?? [];
  const fields = startFen().split(' ');
  const offset = fields[1] === 'b' ? 1 : 0;
  const firstNumber = Number(fields[5]) || 1;
  const rows = [];
  moves.forEach((move, k) => {
    const slot = k + offset;
    if (slot % 2 === 0 || k === 0) {
      rows.push(el('li', {}, el('span', { textContent: `${firstNumber + Math.floor(slot / 2)}.` })));
      if (slot % 2) rows.at(-1).append(el('span', { textContent: '…' }));
    }
    const judged = state.judged[k];
    const button = el('button', { type: 'button' });
    if (judged && NOTABLE.has(judged.kind)) {
      button.classList.add(`k-${judged.kind}`);
      button.append(icon(judged.kind));
    }
    const type = LETTERS.indexOf(move.san[0]);
    if (type > 1) button.append(pieceImg(moverOf(k), type), move.san.slice(1));
    else button.append(move.san);
    if (judged) button.title = CLASSES[judged.kind].label;
    if (k === state.ply - 1 && !state.branch.length) button.classList.add('active');
    button.onclick = () => { stopPlaying(); go(k + 1); };
    rows.at(-1).append(button);
  });
  const end = outcome();
  if (end) rows.push(el('li', { className: 'outcome' }, el('b', { textContent: end.score }), end.text));
  const list = $('moves');
  const scroll = list.scrollTop;
  list.replaceChildren(...rows);
  list.scrollTop = scroll;
  // Chỉ cuộn trong danh sách, không kéo cả trang.
  const active = list.querySelector('.active');
  if (active && end && state.ply === moves.length) list.scrollTop = list.scrollHeight; // thấy cả dòng kết quả
  else if (active) {
    const a = active.getBoundingClientRect(), box = list.getBoundingClientRect();
    if (a.top < box.top) list.scrollTop -= box.top - a.top;
    else if (a.bottom > box.bottom) list.scrollTop += a.bottom - box.bottom;
  } else if (!state.ply) list.scrollTop = 0;
}

function renderGraph() {
  const graph = $('graph');
  const total = state.game?.moves.length ?? 0;
  graph.toggleAttribute('hidden', !state.evals.length || !total || !!state.play);
  const width = graph.clientWidth, height = graph.clientHeight;
  if (!state.evals.length || !width || !total || state.play) return;
  graph.setAttribute('viewBox', `0 0 ${width} ${height}`);
  const x = (i) => (i / total) * width;
  const y = (i) => height - (winPercent(state.evals[i].score) / 100) * height;
  const ready = [];
  for (let i = 0; i <= total; i++) if (state.evals[i]) ready.push(i);
  const make = (tag, attrs) => {
    const node = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  const points = ready.map((i) => `${x(i)},${y(i)}`).join(' ');
  const dots = state.judged.flatMap((j, k) => (j && NOTABLE.has(j.kind) && state.evals[k + 1]
    ? [make('circle', { cx: x(k + 1), cy: Math.max(5, Math.min(height - 5, y(k + 1))), r: 4.5, class: `k-${j.kind}`, fill: 'var(--c)' })]
    : []));
  graph.replaceChildren(
    make('polygon', { points: `${x(ready[0])},${height} ${points} ${x(ready.at(-1))},${height}`, fill: '#fff' }),
    make('line', { x1: 0, y1: height / 2, x2: width, y2: height / 2, stroke: '#999', 'stroke-width': 1 }),
    make('line', { x1: x(state.ply), y1: 0, x2: x(state.ply), y2: height, stroke: '#3aa0ff', 'stroke-width': 2 }),
    ...dots,
  );
}

function renderSummary() {
  const report = $('report');
  report.hidden = !state.judged.length || state.analyzing || !!state.play || !!state.drill;
  if (report.hidden) return;
  const of = (color) => state.judged.filter((j, k) => j && moverOf(k) === color);
  const sides = [of('w'), of('b')];
  const row = (first, cells, tag = 'td') => el('tr', {}, el('td', {}, ...first), ...cells.map((c) => el(tag, { textContent: c })));
  const accuracy = (list) => (list.length ? (list.reduce((s, j) => s + j.accuracy, 0) / list.length).toFixed(1) + '%' : '–');
  $('report-head').textContent = `Độ chính xác: Trắng ${accuracy(sides[0])} · Đen ${accuracy(sides[1])}`;
  const advice = learn.adviceButtons(state.missed ?? {});
  $('advice').replaceChildren(...(advice.length ? [el('p', { textContent: `Coach: phía ${state.flipped ? 'Đen' : 'Trắng'} nên luyện` }), ...advice] : []));
  $('summary').replaceChildren(
    row([''], ['Trắng', 'Đen'], 'th'),
    ...Object.entries(CLASSES).map(([kind, { label }]) =>
      row([el('span', { className: `dot k-${kind}` }), label], sides.map((list) => list.filter((j) => j.kind === kind).length))),
  );
}

// Khung huấn luyện viên. Nội dung do coach-view.js soạn.
function renderCoach(pos, current, judged) {
  const fen = pos.fen();
  const { kind, title, chip, lines } = coachView({ state, play, drill, pos, fen, current, judged, coachOn: $('coach-on').checked,
    resultText: state.play?.result ? `${resultTitle(state.play.result)} Kết thúc do ${state.play.result.reason}.` : '' });
  if (state.hint && !drill.practicing()) {
    const best = current?.best;
    const theme = opportunity(fen, current);
    if (!best) lines.unshift('Đang tìm gợi ý…');
    else if (state.hint === 1) lines.unshift(`Gợi ý: hãy nhìn quân ở ${best.slice(0, 2)}${theme ? `, có ${THEMES[theme.type].toLowerCase()}` : ''}. Bấm lần nữa để xem nước đi.`);
    else lines.unshift(`Gợi ý: ${uciLineToSan(fen, [best])[0]}${theme ? `. ${THEMES[theme.type]}: ${theme.text}` : ''}.`);
  }
  $('verdict').replaceChildren(...(kind ? [icon(kind)] : []), title);
  $('chip').textContent = chip;
  $('line').replaceChildren(...lines.filter(Boolean).map((text) => el('p', { textContent: text })));
}

// Tên khai cuộc của ván đang xem; bấm vào để học.
function renderOpening() {
  const node = $('opening-name');
  const game = state.game;
  const hit = game?.moves.length && game.startFen === START_FEN && state.drill?.kind !== 'puzzle'
    ? openingOf([START_FEN, ...game.moves.slice(0, Math.max(1, state.ply)).map((m) => m.fen)]) : null;
  node.hidden = !hit;
  if (!hit) return;
  node.replaceChildren('📖 ', hit.name);
  if (hit.id && !state.drill && !play.active()) {
    node.append(' ', el('button', { type: 'button', textContent: 'Học', onclick: () => learn.openOpening(hit.id) }));
  }
}

// Đòn đang có trên bàn. Xanh: có lợi cho phía người xem; đỏ: phải đề phòng.
let shownTactics = [];
function updateTactics(fen) {
  const off = !tacticsOn || drill.practicing() || (state.drill && state.drill.kind === 'puzzle') || state.view !== 'review';
  shownTactics = off ? [] : tacticsIn(fen).filter((t) => t.weight >= 90).slice(0, 5);
}
const viewerSide = () => (state.play && state.play.color !== 'both' ? (state.play.color === 'w' ? 0 : 1) : state.flipped ? 1 : 0);
function renderTactics() {
  const list = $('tactics');
  list.hidden = !shownTactics.length;
  list.replaceChildren(...shownTactics.map((t, i) => {
    const item = el('li', { className: `${t.by === viewerSide() ? 'good' : 'bad'} ${focus === i ? 'active' : ''}` },
      el('b', { textContent: THEMES[t.type] }), ` ${t.text}`);
    item.onclick = () => { focus = focus === i ? -1 : i; render(); };
    return item;
  }));
}

function renderDrill() {
  const box = $('drill-actions'), d = state.drill;
  box.hidden = !d;
  if (!d) return;
  const button = (textContent, onclick, className = '') => el('button', { type: 'button', textContent, onclick, className });
  box.replaceChildren(
    ...(d.kind === 'line' && d.mode === 'study' ? [button('Luyện tập', () => drill.restart('practice'), 'primary')] : []),
    ...(d.kind === 'line' && d.mode === 'practice' ? [button('Xem bài', () => drill.restart('study')), button('Làm lại', () => drill.restart('practice'))] : []),
    ...(d.next && (d.done || d.mode === 'study') ? [button(d.kind === 'puzzle' ? 'Câu tiếp' : 'Bài tiếp', d.next, d.done ? 'primary' : '')] : []),
    ...(d.exit ? [button('Về ván đấu', d.exit, d.done ? 'primary' : '')] : []));
}

function renderView() {
  const review = state.view === 'review';
  document.body.dataset.view = state.view; // điện thoại: ẩn bàn cờ khi đang chọn bài
  $('view-review').hidden = !review;
  $('view-import').hidden = review;
  $('title').textContent = !review ? 'MyOwnEngine' : state.play?.lesson ? 'Luyện tàn cuộc' : state.play ? 'Đấu cờ' : state.drill?.kind === 'puzzle' ? 'Câu đố' : state.drill || state.lesson ? 'Bài học' : 'Xem lại ván';
  $('resume').hidden = play.active() || !savedGame();
  const active = play.active();
  $('after-game').hidden = !state.play?.result;
  $('takeback').hidden = !state.play;
  $('takeback').disabled = !play.takebackCount();
  $('resign').hidden = !active;
  $('forward').hidden = active || drill.practicing();
  $('hint').hidden = state.drill?.mode === 'study' || !!state.drill?.done;
  $('hint').disabled = (active && !play.canMove()) || (drill.practicing() && !drill.canMove());
  const here = currentPosition();
  $('play-here').hidden = active || !!state.play || !!state.analyzing || (state.drill ? state.drill.mode !== 'study' || state.ply < state.game.moves.length : !(state.lesson || state.branch.length || (state.game && !state.game.moves.length))) || !here.legalMoves().length;
  $('retry').hidden = active || !!state.drill || state.analyzing || state.branch.length > 0 || !NOTABLE.has(state.judged[state.ply - 1]?.kind) || !state.evals[state.ply - 1]?.best;
}

function render() {
  const pos = currentPosition();
  const moves = currentUci();
  const onMain = !state.branch.length;
  const key = `${startFen()}|${moves.join(' ')}`;
  const current = (onMain && state.evals[state.ply]) || liveCache.get(key);
  const judged = !onMain || !state.ply ? null
    : drill.practicing() ? (moverOf(state.ply - 1) === state.drill.side ? { kind: 'best' } : null)
      : state.judged[state.ply - 1];

  updateSlides(moves);
  updateTactics(pos.fen());
  const shapes = currentShapes();
  renderView();
  renderPromo(pos);
  renderResult();
  renderBoard(pos, moves.at(-1), judged, shapes);
  const hintMove = drill.practicing() ? drill.expected()?.uci : current?.best;
  renderArrows(state.hint === 2 ? hintMove : null, shapes);
  // Đang đấu thì không để lộ đánh giá của máy.
  const playing = play.active() || drill.practicing();
  $('evalbar').classList.toggle('off', playing);
  renderEvalBar(playing ? null : current?.score);
  renderPlayers(pos);
  renderSummary();
  renderCoach(pos, current, judged);
  renderOpening();
  renderTactics();
  renderDrill();
  renderMoves();
  renderGraph();
  $('back').hidden = onMain || !state.game;
  $('hint').classList.toggle('active', !!state.hint);
  $('analyze').hidden = !state.game?.moves.length || !!state.play || !!state.drill;
  $('analyze').textContent = state.analyzing ? 'Dừng' : state.evals.length ? 'Xem lại lần nữa' : 'Bắt đầu xem lại';

  coachLoop();
  if (drill.practicing() || (playing && !state.hint)) stopLive();
  else if (!current || current.partial) evaluateCurrent({ fen: startFen(), moves }, key);
  else stopLive();
}

// ---------- Nhập ván ----------

function setStatus(text, isError = false) {
  $('status').textContent = text;
  $('status').className = isError ? 'error' : '';
}

async function api(path, params) {
  const res = await fetch(`/api/${path}?${new URLSearchParams(params)}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function run(message, task) {
  setStatus(message);
  try {
    await task();
  } catch (e) {
    setStatus(e.message, true);
  }
}

// `viewer`: tên tài khoản đang xem, để lật bàn về phía người đó.
function loadGame(pgn, viewer = '') {
  const game = parsePgn(pgn);
  resetAnalysis();
  stopPlaying();
  leaveAll();
  Object.assign(state, { game, ply: 0, branch: [], selected: null, promo: null, hint: 0, view: 'review' });
  state.flipped = !!viewer && game.headers.Black?.toLowerCase() === viewer.toLowerCase();
  setStatus('');
  render();
}

const OUTCOME = (g, user) => {
  const me = g.white.username.toLowerCase() === user ? g.white : g.black;
  if (me.result === 'win') return 'Thắng';
  const other = me === g.white ? g.black : g.white;
  return other.result === 'win' ? 'Thua' : 'Hòa';
};

function renderGames() {
  const user = $('username').value.trim().toLowerCase();
  const filter = $('timeclass').value;
  const items = state.games.filter((g) => !filter || g.timeClass === filter).map((g) => {
    const date = new Date(g.endTime * 1000).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
    const button = el('button', { type: 'button' },
      `${g.white.username} (${g.white.rating}) – ${g.black.username} (${g.black.rating})`,
      el('small', { textContent: `${OUTCOME(g, user)} · ${g.timeClass} · ${date}` }));
    button.onclick = () => {
      document.querySelector('#games .active')?.classList.remove('active');
      button.classList.add('active');
      run('Đang mở ván…', async () => loadGame(g.pgn, user));
    };
    return el('li', {}, button);
  });
  $('games').replaceChildren(...items);
}

let listRequest = 0;

async function loadMonth() {
  const ticket = ++listRequest;
  await run('Đang tải danh sách ván…', async () => {
    const { games } = await api('games', { user: $('username').value.trim(), month: $('month').value });
    if (ticket !== listRequest) return;
    state.games = games;
    renderGames();
    setStatus(games.length ? `${games.length} ván trong tháng ${$('month').value}` : 'Tháng này không có ván cờ chuẩn nào');
  });
}

$('form-user').onsubmit = (e) => {
  e.preventDefault();
  const user = $('username').value.trim();
  const ticket = ++listRequest;
  state.games = [];
  renderGames();
  $('month').hidden = $('timeclass').hidden = true;
  run('Đang tìm tài khoản…', async () => {
    const { months } = await api('months', { user });
    if (ticket !== listRequest) return;
    if (!months.length) throw new Error('Tài khoản này chưa có ván nào');
    localStorage.setItem('chesscom-user', user);
    $('month').replaceChildren(...months.map((m) => el('option', { value: m, textContent: `Tháng ${m.slice(5)}/${m.slice(0, 4)}` })));
    $('month').hidden = $('timeclass').hidden = false;
    await loadMonth();
  });
};
$('month').onchange = loadMonth;
$('timeclass').onchange = renderGames;

$('form-link').onsubmit = (e) => {
  e.preventDefault();
  run('Đang tìm ván trên Chess.com…', async () => {
    const { game } = await api('game', { url: $('link').value });
    loadGame(game.pgn, localStorage.getItem('chesscom-user') ?? '');
  });
};

$('form-fen').onsubmit = (e) => {
  e.preventDefault();
  run('', async () => {
    const fen = $('fen').value.trim() || START_FEN;
    let pos;
    try { pos = new Position(fen); } catch { throw new Error('FEN không hợp lệ.'); }
    if (pos.attacked(pos.kingSq[pos.side ^ 1], pos.side)) throw new Error('Thế này không hợp lệ: bên không tới lượt đang bị chiếu.');
    openPosition(pos.fen());
  });
};

$('form-pgn').onsubmit = (e) => {
  e.preventDefault();
  run('Đang đọc PGN…', async () => loadGame($('pgn').value, localStorage.getItem('chesscom-user') ?? ''));
};

const REVIEW_TABS = ['user', 'link', 'pgn', 'fen'];
function openTab(name) {
  const inReview = REVIEW_TABS.includes(name);
  for (const t of document.querySelectorAll('[data-tab]')) {
    t.classList.toggle('active', t.dataset.tab === name || (inReview && t.dataset.group === 'review'));
  }
  for (const pane of document.querySelectorAll('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
  $('review-tabs').hidden = !inReview;
  $('games').hidden = name !== 'user';
  localStorage.setItem('tab', name);
  learn.endSession();
  setStatus('');
  learn.renderPane(name);
  if (state.view !== 'import') { stopPlaying(); state.view = 'import'; render(); }
}

// ---------- Đấu với máy ----------

let stockfishReady = false;

// Nhờ engine nghĩ một nước. Stockfish lỗi giữa chừng thì chuyển sang engine của dự án.
function think(level, request, budget) {
  let worker = null, cancelled = false;
  const ask = (w, extra) => { worker = w; return w.evaluate({ ...request, ...extra }); };
  const local = () => ask(createWorker(), level.weak ? { weak: level.weak } : { movetime: Math.max(30, Math.min(level.fallback, budget)) });
  const remote = () => ask(createStockfish(true), { movetime: Math.max(50, Math.min(level.ms, budget)), elo: level.limit });
  const promise = level.weak || !stockfishReady ? local() : remote().catch((e) => {
    if (cancelled) throw e;
    return local();
  });
  return {
    promise: promise.finally(() => worker.terminate()),
    cancel: () => { cancelled = true; worker.terminate(); },
  };
}

function onTick() {
  if (state.ply !== state.game.moves.length) return;
  for (const color of ['w', 'b']) {
    const node = $(`clock-${color}`);
    if (!node) continue;
    node.textContent = clockOf(color);
    node.classList.toggle('low', play.remaining(color) < 20000);
  }
}

function onFinish(result) {
  const { lesson, color, level } = state.play;
  state.premove = null;
  if (lesson) { if (lessonPassed(state.play)) markLearned(lesson.id); return; }
  if (color === 'both' || state.game.moves.length < 6 || state.game.startFen !== START_FEN) return;
  const bot = LEVELS.find((l) => l.id === level);
  state.play.delta = recordGame({
    pgn: toPgn(state.game), botName: bot.name, botElo: bot.elo, color, score: result.score, reason: result.reason, plies: state.game.moves.length,
  });
}

// Tới lượt người chơi: thực hiện nước đã đặt trước nếu còn hợp lệ.
function onTurn() {
  const { premove } = state;
  state.premove = null;
  if (premove && !tryMove(premove.from, premove.to, isPromotion(premove) ? 'q' : '')) render();
}
function isPromotion({ from, to }) {
  return (currentPosition().sq[from] & 7) === 1 && (to >> 4 === 0 || to >> 4 === 7);
}

const play = createPlay({ state, render, think, onTick, onFinish, onTurn, onError: (e) => setStatus(e.message, true) });
const drill = createDrill({ state, render, prepare: () => { resetAnalysis(); stopPlaying(); play.leave(); state.lesson = null; setStatus(''); } });

// Rời mọi chế độ đang mở trước khi sang việc khác.
function leaveAll() {
  play.leave();
  drill.leave();
  learn.endSession();
  setStatus('');
  state.lesson = state.premove = null;
}

function openPosition(fen, lesson = null) {
  resetAnalysis();
  stopPlaying();
  leaveAll();
  Object.assign(state, {
    game: { headers: {}, startFen: fen, moves: [] }, ply: 0, branch: [], selected: null, promo: null, hint: 0, view: 'review', lesson,
    flipped: lesson?.side === 'b',
  });
  setStatus('');
  render();
}

const learn = createLearn({
  $, el, drill, state, render, setStatus,
  startEndgame: (e) => startPlay({ color: e.side, level: 'l8', startFen: e.fen, lesson: e }),
  showPosition: (s) => openPosition(s.fen, s),
  openGame: (g) => { loadGame(g.pgn); state.flipped = g.color === 'b'; render(); },
});

// Quay lại nước sai trong ván để tự tìm nước đúng, xong thì trở về đúng chỗ cũ.
function retryMistake() {
  const k = state.ply - 1, fen = fenAt(state.game, k);
  const saved = { game: state.game, ply: state.ply, evals: state.evals, judged: state.judged, flipped: state.flipped };
  const best = state.evals[k].best;
  const themes = themesOfMistake({ fen, uci: state.game.moves[k].uci, before: state.evals[k], after: state.evals[k + 1] });
  const exit = () => {
    leaveAll();
    Object.assign(state, saved, { branch: [], selected: null, promo: null, hint: 0 });
    render();
  };
  drill.puzzle({ title: 'Thử lại', fen, solution: [best], exit, idea: 'Có nước tốt hơn nước đã đi trong ván. Bạn tìm được không?', doneText: themes[0] ? `Chủ đề: ${THEMES[themes[0]]}.` : '' });
}
$('retry').onclick = retryMistake;
$('play-here').onclick = () => {
  const pos = currentPosition();
  startPlay({ color: pos.side ? 'b' : 'w', level: $('opponent').value === 'human' ? 'l4' : $('opponent').value, startFen: pos.fen() });
};

function startPlay(options) {
  resetAnalysis();
  stopPlaying();
  leaveAll();
  setStatus('');
  play.begin(options);
}

function fillOpponents() {
  const selected = $('opponent').value || localStorage.getItem('opponent') || 'l3';
  $('opponent').replaceChildren(
    ...LEVELS.map((l) => el('option', { value: l.id, textContent: l.name })),
    el('option', { value: 'human', textContent: 'Hai người cùng máy' }));
  $('opponent').value = selected;
  if (!$('opponent').value) $('opponent').value = 'l3';
  renderBots();
}

function renderBots() {
  const human = $('opponent').value === 'human';
  $('side-picker').hidden = human;
  const card = (id, face, name, elo, about) => el('button', {
    type: 'button', className: `bot ${$('opponent').value === id ? 'active' : ''}`, title: about, ariaPressed: String($('opponent').value === id),
    onclick: () => { $('opponent').value = id; renderBots(); },
  }, el('span', { className: 'face', textContent: face }), el('b', { textContent: name }), el('small', { textContent: elo }));
  const chosen = LEVELS.find((l) => l.id === $('opponent').value);
  const engine = !chosen || chosen.weak || !stockfishReady ? 'engine TCNS' : 'Stockfish';
  $('bots').replaceChildren(
    ...LEVELS.map((l) => card(l.id, l.face, l.name, l.weak ? `~${l.elo}` : l.id === 'l8' ? 'Tối đa' : l.elo, l.about)),
    card('human', '👥', 'Bạn bè', 'cùng máy', 'Hai người chơi trên một máy'),
    el('p', { textContent: human ? 'Hai người thay nhau đi trên cùng một máy.' : `${chosen.about} (${engine})` }));
}

$('opponent').onchange = renderBots;
$('form-play').onsubmit = (e) => {
  e.preventDefault();
  if (play.active() && state.game.moves.length && !confirm('Bỏ ván đang chơi để bắt đầu ván mới?')) return;
  const human = $('opponent').value === 'human';
  const side = document.querySelector('[name=side]:checked').value;
  const [base, inc] = $('time-control').value.split('+').map(Number);
  localStorage.setItem('opponent', $('opponent').value);
  startPlay({
    color: human ? 'both' : side === 'random' ? 'wb'[Math.floor(Math.random() * 2)] : side,
    level: human ? 'l1' : $('opponent').value,
    tc: base ? { base, inc } : null,
  });
};
$('resume').onclick = () => {
  const save = savedGame();
  try {
    startPlay(save);
  } catch (e) {
    localStorage.removeItem('play');
    play.leave();
    state.game = null;
    state.ply = 0;
    render();
    setStatus('Không mở lại được ván dở.', true);
  }
};
$('takeback').onclick = () => { stopPlaying(); play.takeback(); };
$('resign').onclick = () => { if (confirm('Bạn chắc chắn muốn đầu hàng?')) play.resign(); };
$('review-game').onclick = () => {
  leaveAll();
  go(0);
  if (state.game.moves.length) analyzeGame();
};
$('new-game').onclick = () => {
  state.view = 'import';
  openTab('play');
  render();
};
$('copy-pgn').onclick = async () => {
  try {
    await navigator.clipboard.writeText(toPgn(state.game));
    setStatus('Đã chép PGN.');
  } catch {
    setStatus('Trình duyệt không cho chép PGN.', true);
  }
};

// ---------- Giao diện ----------

function applyLook() {
  document.body.dataset.board = $('board-theme').value;
  for (const img of document.querySelectorAll('[data-piece]')) img.src = pieceSrc(img.dataset.piece);
}
$('piece-set').value = pieceSet;
$('board-theme').value = localStorage.getItem('board-theme') ?? 'blue';
if (!$('board-theme').value) $('board-theme').value = 'blue';
$('sound').checked = soundEnabled();
$('piece-set').onchange = () => { pieceSet = $('piece-set').value; localStorage.setItem('piece-set', pieceSet); applyLook(); render(); };
$('board-theme').onchange = () => { localStorage.setItem('board-theme', $('board-theme').value); applyLook(); };
$('sound').onchange = () => setSound($('sound').checked);
applyLook();
$('coach-on').checked = localStorage.getItem('coach') !== 'off';
$('coach-on').onchange = () => { localStorage.setItem('coach', $('coach-on').checked ? 'on' : 'off'); render(); };
function toggleTactics(on) {
  tacticsOn = on;
  localStorage.setItem('tactics', on ? 'on' : 'off');
  $('show-tactics').classList.toggle('active', on);
}
toggleTactics(tacticsOn);
$('show-tactics').onclick = () => { toggleTactics(!tacticsOn); render(); };
fillOpponents();
for (const t of document.querySelectorAll('[data-tab]')) t.onclick = () => openTab(t.dataset.tab);
openTab(document.querySelector(`[data-tab="${localStorage.getItem('tab')}"]`) ? localStorage.getItem('tab') : 'play');

// ---------- Điều khiển ----------

let timer = null;

function setPlayIcon() {
  $('play-icon').setAttribute('d', timer ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z');
}

function stopPlaying() {
  clearInterval(timer);
  timer = null;
  setPlayIcon();
}

function togglePlay() {
  if (timer) return stopPlaying();
  if (!state.game) return;
  if (state.ply >= state.game.moves.length) go(0);
  timer = setInterval(() => {
    if (state.ply >= state.game.moves.length) stopPlaying();
    else step(1);
  }, 900);
  setPlayIcon();
}

// Mọi thao tác di chuyển bằng tay đều dừng tự chạy.
const manual = (action) => () => { stopPlaying(); action(); };

$('first').onclick = manual(() => go(0));
$('prev').onclick = manual(() => step(-1));
$('next').onclick = $('forward').onclick = manual(() => step(1));
$('last').onclick = manual(() => go(Infinity));
$('back').onclick = manual(() => go(state.ply));
$('play').onclick = togglePlay;
$('hint').onclick = () => {
  // Đang đấu hoặc luyện: gợi ý nhẹ trước, nước đi sau. Xem lại ván thì hiện luôn.
  const gentle = play.active() || drill.practicing();
  state.hint = gentle ? (state.hint + 1) % 3 : state.hint ? 0 : 2;
  if (state.hint && drill.practicing()) {
    state.selected = squareOf(drill.expected().uci.slice(0, 2));
    drill.usedHint();
  }
  render();
};
$('flip').onclick = () => { state.flipped = !state.flipped; render(); };
$('gear').onclick = () => { $('settings').hidden = !$('settings').hidden; render(); };
// Nút ← và kính lúp: chuyển giữa chọn ván và xem lại.
$('nav-back').onclick = () => {
  stopPlaying();
  learn.renderPane(localStorage.getItem('tab'));
  state.view = state.view === 'review' ? 'import' : state.game ? 'review' : 'import';
  render();
};
$('search').onclick = () => { stopPlaying(); state.view = 'import'; render(); };
$('analyze').onclick = analyzeGame;
$('speed').onchange = () => {
  stopLive();
  liveCache.clear();
  render();
};
$('engine-kind').onchange = () => {
  localStorage.setItem('engine', engineKind());
  resetAnalysis();
  render();
};

$('graph').onclick = (e) => {
  const box = $('graph').getBoundingClientRect();
  stopPlaying();
  go(Math.round(((e.clientX - box.left) / box.width) * state.game.moves.length));
};
window.addEventListener('resize', renderGraph);
$('report').addEventListener('toggle', renderGraph);

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
  const actions = {
    ArrowLeft: manual(() => step(-1)), ArrowRight: manual(() => step(1)),
    ArrowUp: manual(() => go(0)), ArrowDown: manual(() => go(Infinity)),
    f: () => $('flip').click(),
    t: () => $('show-tactics').click(),
    ' ': togglePlay,
  };
  const action = actions[e.key];
  if (action) { e.preventDefault(); action(); }
});

$('username').value = localStorage.getItem('chesscom-user') ?? '';

// Chọn Stockfish nếu máy chủ có, trừ khi người dùng đã chọn engine có sẵn.
try {
  let info;
  if (HOSTED) {
    const { createWasmPool } = await import('./stockfish-wasm.js');
    wasmPool = createWasmPool();
    info = { stockfish: true, workers: wasmPool.size };
  } else info = await api('engine', {});
  if (info.stockfish) {
    stockfishReady = true;
    fillOpponents();
    remoteWorkers = info.workers;
    const option = $('engine-kind').querySelector('[value=stockfish]');
    option.disabled = false;
    option.textContent = 'Stockfish';
    if (localStorage.getItem('engine') !== 'builtin') $('engine-kind').value = 'stockfish';
  }
} catch (e) {
  setStatus(e.message, true);
}
render();
