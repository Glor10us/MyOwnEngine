// Bộ điều phối: nối các phần với nhau, nhận thao tác của người dùng, vẽ trang và đồng bộ địa chỉ.
import { Position, START_FEN } from '../src/board.js';
import { isBad, winFor } from '../src/analysis.js';
import { themesOfMistake } from '../src/coach.js';
import { cleanFen } from '../src/fen.js';
import { outcomeOf } from '../src/game.js';
import { loadOpeningNames } from '../src/opening-book.js';
import { toPgn, toSan } from '../src/pgn.js';
import { fenAt, judgeAround, reportOf } from '../src/review.js';
import { THEMES, tacticsIn } from '../src/tactics.js';
import { createAnalyzer } from './analyzer.js';
import { faceBox, preload } from './art.js';
import { createBoardView, squareOf } from './board-view.js';
import { botOf, say } from './bots.js';
import { createDrill, movesFromUci } from './drill.js';
import { createEditor } from './editor.js';
import { HOSTED, createBuiltin, createEngine, createStockfish, engines, initEngines, usingStockfish } from './engines.js';
import { createHome } from './home.js';
import { createImport } from './import.js';
import { createLearn } from './learn.js';
import { createLive } from './live.js';
import { createMovesView } from './moves-view.js';
import { createOnline, secretIn } from './online.js';
import { createPanel, lessonPassed } from './panel.js';
import { createPlay, forgetSavedGame, savedGame } from './play.js';
import { createPlayers } from './players.js';
import { onPref, prefs, setPref } from './prefs.js';
import { createProfile } from './profile.js';
import { createPuzzles } from './puzzles.js';
import { createReviewView } from './review-view.js';
import { openSettings } from './settings.js';
import { chosenBot, createSetup, setupView } from './setup.js';
import { shareDialog, unpackText } from './share.js';
import { moveSound } from './sound.js';
import { currentPosition, currentUci, moverAt, showGame, startFen, state, unselect } from './state.js';
import { markLearned, profile, recordGame, recordMissed } from './store.js';
import { $, allPieces, confirmDialog, glyph, toast } from './ui.js';

const PAGES = { home: '#/', play: '#/choi', puzzle: '#/cau-do', learn: '#/hoc', review: '#/xem-lai', profile: '#/ho-so' };
const BOARD = '#/ban-co', EDITOR = '#/sap-co';
const other = (color) => (color === 'w' ? 'b' : 'w');
const fail = (e) => toast(e.message, true);

// Việc đang làm trên bàn cờ.
const modeOf = () => (state.drill ? 'drill' : state.play ? (state.play.result ? 'over' : 'play') : state.lesson ? 'lesson' : state.free ? 'free' : 'review');

// ---------- Các phần ----------

function onlineSay(text, mine = false) {
  if (!state.play) return;
  players.say(mine ? state.play.color : other(state.play.color), text, render);
  render();
}

const play = createPlay({ state, render, think, onError: fail, onFinish, onTurn, onMove, onTick: () => players.tick() });
const drill = createDrill({ state, render, prepare: () => stopAll() });
const live = createLive({ state, render, play, onError: fail, onJudged: checkHold });
const players = createPlayers({ state, play });
const analyzer = createAnalyzer({ state, render, onDone: onAnalyzed, onError: fail });
const online = createOnline({ state, play, render, startGame: startPlay, say: onlineSay });
const board = createBoardView({
  state, render, promote: tryMove,
  press: (sq, e) => state.view === 'editor' && editor.press(sq, e),
  tap: (sq) => (state.view === 'editor' ? editor.drop(state.selected, sq) : state.view === 'board' && tryMove(state.selected, sq)),
  drop: (from, to) => (state.view === 'editor' ? editor.drop(from, to) : to >= 0 && tryMove(from, to)),
  liftable,
});
const editor = createEditor({ state, view: board, render, analyze: (fen) => openPosition(fen), playFrom });
const review = createReviewView({
  state, go, playMove: (uci) => tryMove(squareOf(uci.slice(0, 2)), squareOf(uci.slice(2, 4)), uci.slice(4)),
  analyze: analyzer, advice: (missed) => puzzles.adviceButtons(missed), share, faceOf: (color) => players.faceOf(color, 'large'),
  deeper: () => { const { key, request } = here(); live.deeper(request, key); render(); },
});
const drawMoves = createMovesView({ state, go, moverOf: moverAt, trimBranch: (n) => { state.branch.length = n; unselect(); render(); } });
const puzzles = createPuzzles({ state, drill, render, showPage: (top) => openPage('puzzle', top) });
const learn = createLearn({
  drill, render, showLesson, themes: () => openPage('puzzle'),
  startEndgame: (e) => startPlay({ color: e.side, level: 'l8', startFen: e.fen, lesson: e }),
});
const importer = createImport({ openGame, openPosition, openEditor: () => showEditor() });
const profilePage = createProfile({ openGame, adviceButtons: puzzles.adviceButtons });
const setup = createSetup({ start: startPlay, host: (options) => online.host(options).catch(fail), resume, render });
const home = createHome({
  openGame, learn,
  go: {
    play: () => openPage('play'), bot: () => { setup.mode('bot'); openPage('play'); }, friend: () => { setup.mode('friend'); openPage('play'); }, learn: () => openPage('learn'), puzzle: () => puzzles.begin('rated'), daily: () => puzzles.begin('daily'),
    review: () => openPage('review'), profile: () => openPage('profile'), resume,
  },
});
const panel = createPanel({
  state, play, drill, online, players,
  act: {
    render, go, moverAt, focusTactic, hint, offerDraw, resign, retry, showBest, backToGame, promoteBranch, rematch,
    takeback: () => play.takeback(), review: () => openGame({ game: state.game, viewer: state.viewer, faces: state.faces }), newGame: () => openPage('play'), pickGame: () => openPage('review'),
    playHere: () => playFrom(currentPosition().fen()), editHere: () => showEditor(currentPosition().fen()),
    analyzeDrill: () => openPosition(state.game.startFen, state.game.moves, state.flipped),
    learnOpening: (id) => { if (!busyOnline()) learn.openOpening(id); },
  },
});
const DRAW_PAGE = { home: home.draw, play: setup.draw, puzzle: puzzles.draw, learn: learn.draw, review: importer.draw, profile: profilePage.draw };

// ---------- Chuyển việc ----------

// Dừng mọi thứ đang chạy. Ván với máy đang dở vẫn được lưu để chơi tiếp.
// keepRoom: ván mới cũng trong phòng đang mở (đấu lại với bạn).
function stopAll(keepRoom) {
  stopAuto();
  analyzer.stop();
  live.stop();
  players.hush();
  if (!keepRoom && online.inGame()) online.close();
  play.leave();
  drill.leave();
}
function leaveAll(keepRoom = false) { stopAll(keepRoom); puzzles.end(); }

// Đang đấu qua mạng thì không cho việc khác chen ngang.
function busyOnline() {
  const busy = online.inGame() && play.active();
  if (busy) toast('Bạn đang đấu với bạn bè. Hãy chơi xong hoặc đầu hàng trước.', true);
  return busy;
}

// top: luôn về đầu trang, kể cả khi quay lại trang vừa rời.
async function openPage(page, top = false) {
  if (online.inGame() && play.active()) {
    render(); // giữ nguyên địa chỉ trong lúc hỏi
    if (!await confirmDialog('Rời ván đang đấu?', 'Bạn sẽ bị xử thua ván này.', 'Rời ván', 'Ở lại')) return;
    play.resign();
  }
  if (state.view === 'board') {
    const keep = !state.play && !state.drill; // ván đang xem lại thì giữ, bấm Quay lại của trình duyệt là về
    leaveAll();
    if (!keep) state.game = null;
  }
  const back = !top && state.view === 'board' && state.page === page;
  Object.assign(state, { view: 'page', page });
  unselect();
  render();
  DRAW_PAGE[page]();
  for (const box of [document.scrollingElement, $('page')]) box.scrollTop = back ? readAt : 0;
}

function showBoard() {
  state.view = 'board';
  render();
  if (modeOf() === 'review' && !state.report && !state.analyzing) analyzer.start();
}

function openGame({ game, viewer = null, faces = {} }) {
  if (busyOnline()) return;
  leaveAll();
  showGame(game, { viewer, faces, flipped: viewer === 'b', tab: 'report' });
  showBoard();
}

// Bàn phân tích tự do. moves: các nước đã đi từ thế đó.
function openPosition(fen = START_FEN, moves = [], flipped = fen.split(' ')[1] === 'b') {
  if (busyOnline()) return;
  leaveAll();
  showGame({ headers: {}, startFen: fen, moves: [...moves] }, { free: true, flipped, ply: moves.length });
  render();
}
function showLesson(lesson) {
  leaveAll();
  showGame({ headers: {}, startFen: lesson.fen, moves: [] }, { lesson, viewer: lesson.side, flipped: lesson.side === 'b' });
  render();
}
function showEditor(fen) {
  if (busyOnline()) return;
  leaveAll();
  if (fen) editor.load(fen);
  unselect();
  Object.assign(state, { view: 'editor', game: null, flipped: false, faces: {} });
  render();
}
async function playFrom(fen) {
  await openPage('play');
  setup.from(fen);
}

function startPlay({ color, level = null, headers, faces, ...rest }) {
  leaveAll(!!rest.remote);
  setup.clear();
  if (!headers) {
    const bot = level && botOf(level), foe = other(color), key = { w: 'White', b: 'Black' };
    headers = bot ? { [key[color]]: prefs.name, [`${key[color]}Elo`]: profile.rating, [key[foe]]: bot.name, [`${key[foe]}Elo`]: bot.elo } : { White: 'Trắng', Black: 'Đen' };
    faces = bot ? { [color]: prefs.face, [foe]: bot.face } : {};
  }
  play.begin({ color, level, headers, faces, ...rest });
}
function resume() {
  const save = savedGame();
  try { startPlay(save); } catch {
    forgetSavedGame();
    play.leave();
    state.game = null;
    openPage('play');
    toast('Không mở lại được ván dở.', true);
  }
}
function rematch() {
  const { color, level, tc, lesson, remote } = state.play;
  if (remote) online.rematch(); else startPlay({ color, level, tc, lesson, startFen: state.game.startFen });
}

// ---------- Địa chỉ trang ----------

const routeOf = () => (state.view === 'page' ? PAGES[state.page] : state.view === 'editor' ? EDITOR : BOARD);
function syncRoute() {
  const want = routeOf();
  if ((location.hash || '#/') !== want) history.pushState(null, '', want);
}

async function applyRoute(hash = location.hash || '#/') {
  const page = Object.keys(PAGES).find((p) => PAGES[p] === hash), secret = secretIn(hash);
  try {
    if (page) return await openPage(page);
    if (hash === EDITOR) return showEditor();
    if (hash.startsWith('#g=')) return importer.open(await unpackText(hash.slice(3)));
    if (hash.startsWith('#fen=')) return openPosition(cleanFen(decodeURIComponent(hash.slice(5))));
    if (secret) {
      setup.mode('friend');
      await openPage('play');
      return await online.join(secret);
    }
    if (hash === BOARD) {
      if (state.game) return showBoard();
      if (restoreBoard()) return undefined;
      if (savedGame()) return resume();
    }
  } catch (e) { toast(hash.startsWith('#') && hash.includes('=') ? 'Link này bị hỏng hoặc thiếu.' : e.message, true); }
  return openPage('home');
}
window.addEventListener('hashchange', () => applyRoute());

// Tải lại trang giữa lúc xem lại thì mở lại đúng chỗ.
window.addEventListener('pagehide', () => {
  sessionStorage.removeItem('board');
  if (state.view !== 'board' || !['review', 'free'].includes(modeOf())) return;
  const { free, viewer, faces, flipped, ply, tab, game } = state;
  sessionStorage.setItem('board', JSON.stringify({ ...game, moves: game.moves.map((m) => [m.uci, m.clock]), show: { free, viewer, faces, flipped, ply, tab } }));
});
function restoreBoard() {
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem('board')); } catch { /* bỏ qua */ }
  if (!saved) return false;
  const moves = movesFromUci(saved.startFen, saved.moves.map(([uci]) => uci)).map((m, k) => ({ ...m, clock: saved.moves[k][1] }));
  showGame({ headers: saved.headers, startFen: saved.startFen, moves }, saved.show);
  showBoard();
  return true;
}

// ---------- Đi quân ----------

function go(ply) {
  stopAuto();
  jump(ply);
}
function jump(ply) {
  const { moves } = state.game;
  if (ply === state.ply + 1 && !state.branch.length && moves[state.ply]) moveSound(moves[state.ply].san);
  if (state.report || state.analyzing) state.tab = 'moves';
  Object.assign(state, { ply: Math.max(0, Math.min(moves.length, ply)), branch: [], line: null });
  unselect();
  render();
}
function step(delta) {
  if (!state.branch.length) return jump(state.ply + delta);
  const next = state.line?.moves[state.branch.length];
  if (delta > 0 && next) return pushBranch(next);
  if (delta < 0) { state.branch.pop(); unselect(); render(); }
  return undefined;
}
function pushBranch(uci) {
  const pos = currentPosition();
  moveSound(toSan(pos, pos.parseMove(uci)));
  state.branch.push(uci);
  if (state.line && state.branch.some((u, i) => u !== state.line.moves[i])) state.line = null;
  unselect();
  render();
}

const canPremove = () => play.active() && !play.canMove() && state.play.color !== 'both' && state.ply === state.game.moves.length;
const movable = () => (play.active() ? play.canMove() : drill.practicing() && !state.branch.length ? drill.canMove() : true);
function premoveTargets(from) {
  const pos = currentPosition();
  pos.side ^= 1;
  return pos.generate().filter((m) => (m & 127) === from).map((m) => (m >> 7) & 127);
}
function liftable(sq) {
  if (state.view === 'editor') return editor.men()[sq];
  if (state.view !== 'board') return 0;
  const pos = currentPosition();
  if (canPremove()) return pos.sq[sq] && (pos.sq[sq] >> 3) === (state.play.color === 'w' ? 0 : 1) ? pos.sq[sq] : 0;
  return movable() && pos.legalMoves().some((m) => (m & 127) === sq) ? pos.sq[sq] : 0;
}

// Đi nước từ `from` tới `to` nếu hợp lệ. Phong cấp mà chưa chọn quân thì mở bảng chọn.
function tryMove(from, to, promo = '') {
  if (canPremove()) {
    if (!premoveTargets(from).includes(to)) return false;
    Object.assign(state, { premove: { from, to }, selected: null });
    render();
    return true;
  }
  if (!movable()) return false;
  const pos = currentPosition();
  // Kéo vua vào xe của mình cũng là nhập thành.
  const [a, b] = [pos.sq[from], pos.sq[to]];
  if ((a & 7) === 6 && (b & 7) === 4 && a >> 3 === b >> 3) to = to > from ? from + 2 : from - 2;
  const found = pos.legalMoves().filter((m) => (m & 127) === from && ((m >> 7) & 127) === to).map((m) => pos.toUci(m));
  if (!found.length) return false;
  if (found.length > 1 && !promo) {
    if (!prefs.autoQueen) {
      Object.assign(state, { promo: { from, to }, selected: null });
      render();
      return true;
    }
    promo = 'q';
  }
  const uci = found.find((u) => u.slice(4) === promo) ?? found[0];
  stopAuto();
  if (play.active()) { play.move(uci); return true; }
  if (drill.practicing() && !state.branch.length) { drill.move(uci); return true; }
  const { moves } = state.game;
  if (!state.branch.length && moves[state.ply]?.uci === uci) jump(state.ply + 1);
  else if (state.free && !state.branch.length && state.ply === moves.length) {
    moves.push(movesFromUci(pos.fen(), [uci])[0]);
    jump(state.ply + 1);
  } else pushBranch(uci);
  return true;
}

function backToGame() {
  if (state.line) state.ply++; // đang xem nước tốt nhất thay cho nước đã đi: về lại nước đó
  Object.assign(state, { branch: [], line: null });
  unselect();
  render();
}
function promoteBranch() {
  const { game, ply, branch } = state, added = movesFromUci(currentFenAt(ply), branch);
  game.moves.splice(ply, Infinity, ...added);
  state.evals.length = Math.min(state.evals.length, ply + 1);
  state.judged.length = Math.min(state.judged.length, ply);
  Object.assign(state, { ply: ply + added.length, branch: [], line: null });
  render();
}
const currentFenAt = (ply) => fenAt(state.game, ply);

// ---------- Đấu ----------

// Nhờ engine nghĩ một nước. Stockfish lỗi giữa chừng thì chuyển sang engine của dự án.
function think(bot, request, budget) {
  let worker = null, cancelled = false;
  const ask = (w, extra) => { worker = w; return w.evaluate({ ...request, ...extra }); };
  const local = () => ask(createBuiltin(), bot.weak ? { weak: bot.weak } : { movetime: Math.max(30, Math.min(bot.fallback, budget)) });
  const strong = () => ask(createStockfish(true), { movetime: Math.max(50, Math.min(bot.ms, budget)), elo: bot.limit });
  const promise = bot.weak || !engines.stockfish ? local() : strong().catch((e) => {
    if (cancelled) throw e;
    return local();
  });
  return { promise: promise.finally(() => worker.terminate()), cancel: () => { cancelled = true; worker.terminate(); } };
}

function onMove(entry, color) {
  const { color: mine, remote, level, lesson } = state.play, k = state.game.moves.length - 1;
  if (remote) { if (color === mine) online.send(); return; }
  if (mine === 'both') { if (prefs.autoFlip) state.flipped = play.turn() === 'b'; return; }
  if (!level || lesson || Math.random() > 0.45) return;
  const victim = new Position(fenAt(state.game, k)).sq[squareOf(entry.uci.slice(2, 4))] & 7, byBot = color !== mine;
  const event = entry.san.endsWith('+') ? (byBot ? 'check' : 'checked') : victim > 1 ? (byBot ? 'took' : 'lost') : null;
  if (event) players.say(other(mine), say(event), render);
}

// Tới lượt người chơi: thực hiện nước đã đặt trước nếu còn hợp lệ.
function onTurn() {
  const { premove } = state;
  state.premove = null;
  if (!premove) return;
  const pawn = (currentPosition().sq[premove.from] & 7) === 1, last = premove.to >> 4 === 0 || premove.to >> 4 === 7;
  if (!tryMove(premove.from, premove.to, pawn && last ? 'q' : '')) render();
}

function onFinish(result) {
  const { lesson, color, level, remote, helped } = state.play, { moves } = state.game, peer = remote && online.peer(), bot = level && botOf(level);
  if (remote) online.send();
  if (lesson) { if (lessonPassed(state.play)) markLearned(lesson.id); return; }
  if (moves.length < 2) return;
  const rated = bot && !helped && moves.length >= 6 && state.game.startFen === START_FEN;
  state.play.delta = recordGame({
    pgn: toPgn(state.game), title: bot?.name ?? peer?.name ?? 'Hai người cùng máy', face: bot?.face ?? peer?.face ?? 'same', color: color === 'both' ? null : color,
    score: result.score, reason: result.reason, plies: moves.length, botElo: rated ? bot.elo : null,
  });
  if (bot) players.say(other(color), say(result.score === '1/2-1/2' ? 'draw' : (result.score === '1-0') === (color === 'w') ? 'loss' : 'win'), render);
}

// Bài thủ hòa: qua đủ số nước mà thế vẫn vững thì đạt.
function checkHold(i, { score }) {
  const { lesson, color } = state.play;
  if (!lesson?.hold || i !== state.game.moves.length || i < lesson.hold * 2 || winFor(score, other(color)) > 70) return false;
  play.conclude({ score: '1/2-1/2', reason: `giữ vững ${lesson.hold} nước` });
  return true;
}

async function resign() {
  if (await confirmDialog('Đầu hàng?', 'Ván sẽ kết thúc và bạn thua.', 'Đầu hàng', 'Chơi tiếp')) play.resign();
}

let lastOffer = { game: null, ply: 0 };
async function offerDraw() {
  if (state.play.remote) return online.offerDraw();
  const { game } = state, ply = game.moves.length, foe = other(state.play.color), bot = botOf(state.play.level);
  if (lastOffer.game === game && ply - lastOffer.ply < 10) return toast(`${bot.name} vừa từ chối. Thử lại sau vài nước nữa.`);
  let score = (state.evals[ply] ?? state.evals[ply - 1])?.score;
  if (!score) {
    const engine = createEngine(true);
    score = (await engine.evaluate({ fen: game.startFen, moves: game.moves.map((m) => m.uci), movetime: 300 }).catch(() => null))?.score;
    engine.terminate();
  }
  if (!score || state.game !== game || !play.active()) return undefined;
  // Máy đồng ý khi đang kém, hoặc ván đã dài mà nó không hơn gì.
  const chance = winFor(score, foe), yes = chance < 35 || (ply >= 60 && chance <= 53);
  players.say(foe, say(yes ? 'drawYes' : 'drawNo'), render);
  if (yes) return play.conclude({ score: '1/2-1/2', reason: 'thỏa thuận hòa' });
  lastOffer = { game, ply };
  toast(`${bot.name} không đồng ý hòa.`);
  return render();
}

function hint() {
  // Đang đấu hoặc luyện: gợi ý nhẹ trước, nước đi sau.
  state.hint = (state.hint + 1) % 3;
  if (play.active()) state.play.helped = true;
  if (state.hint && drill.practicing()) {
    state.selected = squareOf(drill.expected().uci.slice(0, 2));
    drill.usedHint();
  }
  render();
}

// ---------- Xem lại ván ----------

function onAnalyzed(restored) {
  const { game, evals, judged, viewer } = state, names = viewer ? { [viewer]: 'bạn', [other(viewer)]: 'đối phương' } : undefined;
  const { sides } = state.report = reportOf(game, evals, judged, names);
  // Gom chủ đề của các nước sai để gợi ý bài luyện.
  const side = viewer ?? (state.flipped ? 'b' : 'w'), missed = state.missed = {};
  judged.forEach((j, k) => {
    if (!isBad(j.kind) || j.kind === 'inaccuracy' || moverAt(k) !== side) return;
    for (const t of themesOfMistake({ fen: fenAt(game, k), uci: game.moves[k].uci, before: evals[k], after: evals[k + 1] })) missed[t] = (missed[t] ?? 0) + 1;
  });
  if (!restored) {
    if (viewer) recordMissed(Object.keys(missed));
    analyzer.save({ w: sides.w.accuracy, b: sides.b.accuracy });
  }
  render();
}

// Lùi lại trước nước vừa đi rồi đi nước tốt nhất thay vào.
function showBest() {
  const k = state.ply - 1, { pv, best } = state.evals[k];
  stopAuto();
  unselect();
  const line = { fen: fenAt(state.game, k), moves: pv?.length ? pv : [best] };
  Object.assign(state, { ply: k, branch: [], line });
  render();
  setTimeout(() => { if (state.line === line && !state.branch.length) pushBranch(line.moves[0]); }, 260);
}

// Quay lại nước sai trong ván để tự tìm nước đúng, xong thì trở về đúng chỗ cũ.
function retry() {
  const k = state.ply - 1, fen = fenAt(state.game, k), { best } = state.evals[k];
  const saved = { ...state, marks: new Set(), analyzing: null };
  const theme = themesOfMistake({ fen, uci: state.game.moves[k].uci, before: state.evals[k], after: state.evals[k + 1] })[0];
  drill.puzzle({
    title: 'Thử lại', fen, solution: [best], names: { w: state.game.headers.White || 'Trắng', b: state.game.headers.Black || 'Đen' }, prompt: 'Tìm nước tốt hơn nước đã đi trong ván', doneText: theme ? `Chủ đề: ${THEMES[theme]}.` : '',
    exit: () => { leaveAll(); Object.assign(state, saved, { branch: [], line: null, view: 'board' }); unselect(); showBoard(); },
  });
}

function share() { shareDialog({ game: state.game, fen: currentPosition().fen(), lastMove: currentUci().at(-1), flipped: state.flipped }); }

// ---------- Vẽ ----------

let focus = -1, shownTactics = [], tacticsMemo = { fen: '' }; // focus: đòn đang được chọn trong danh sách
function focusTactic(i) { focus = focus === i ? -1 : i; render(); }

function updateTactics(fen, mode) {
  const show = prefs.tactics && !state.play?.remote && (mode === 'drill' ? state.drill.kind !== 'puzzle' || state.branch.length : mode !== 'over');
  if (!show) { shownTactics = []; return; }
  if (tacticsMemo.fen !== fen) tacticsMemo = { fen, list: tacticsIn(fen).filter((t) => t.weight >= 90) };
  const side = (state.viewer ?? (state.flipped ? 'b' : 'w')) === 'w' ? 0 : 1;
  shownTactics = tacticsMemo.list.slice(0, mode === 'play' ? 4 : 2).map((t) => ({ ...t, good: t.by === side }));
}

// Thế đang xem: khóa để nhớ kết quả, và yêu cầu gửi cho engine.
const here = () => { const moves = currentUci(); return { key: `${startFen()}|${moves.join(' ')}|${usingStockfish() ? 'sf' : 'tcns'}`, request: { fen: startFen(), moves } }; };

function arrowsOf({ mode, current, judged }) {
  const { lesson, branch, ply, evals } = state, arrows = [], squares = [];
  if (lesson && !branch.length) {
    squares.push(...lesson.marks);
    arrows.push(...lesson.arrows.map((a) => [a, 'better']));
  }
  // Đang đấu thì tự chỉ ra đòn; xem lại thì chỉ khi người dùng bấm vào.
  shownTactics.forEach((t, i) => {
    if (focus >= 0 ? i !== focus : mode !== 'play' || i > 1 || t.weight < 150) return;
    if (focus === i) squares.push(...t.squares);
    arrows.push(...t.arrows.map((a) => [a, t.good ? '#5aa032' : '#d73c32']));
  });
  const wanted = drill.practicing() && !branch.length ? drill.expected()?.uci : current?.best;
  if (state.hint === 2 && wanted) arrows.push([wanted, 'best']);
  else if (prefs.bestArrow && !play.active() && !drill.practicing() && !lesson && focus < 0) {
    if (judged && isBad(judged.kind) && evals[ply - 1]?.best) arrows.push([evals[ply - 1].best, 'better']);
    else if (mode === 'free' || branch.length) { if (current?.best) arrows.push([current.best, 'best']); }
  }
  return { arrows, squares };
}

// Dấu kết quả trên hai vua ở thế cuối.
function kingMarks() {
  const { game, ply, branch } = state, end = game.moves.length && ply === game.moves.length && !branch.length && outcomeOf(game);
  if (!end) return null;
  return end.winner ? { [end.winner]: 'win', [other(end.winner)]: end.how } : { w: 'draw', b: 'draw' };
}

function drawPlay() { // bàn cờ xem trước ở trang Chơi
  const { fen, flipped } = setupView(), pos = new Position(fen ?? START_FEN), bot = chosenBot(), mine = flipped ? 'b' : 'w', key = { w: 'White', b: 'Black' };
  Object.assign(state, { flipped, faces: bot ? { [mine]: prefs.face, [other(mine)]: bot.face } : {} });
  board.draw({ sq: pos.sq });
  board.drawPromo(0);
  players.drawEval(null);
  players.draw(pos, bot ? { [key[mine]]: prefs.name, [`${key[mine]}Elo`]: profile.rating, [key[other(mine)]]: bot.name, [`${key[other(mine)]}Elo`]: bot.elo } : {});
}

function drawBoard() {
  const mode = modeOf(), pos = currentPosition(), fen = pos.fen(), moves = currentUci(), onMain = !state.branch.length, { key, request } = here();
  const cached = live.get(key), playing = play.active(), practicing = drill.practicing() && onMain;
  // Bàn tự do: chấm luôn từng nước khi đã có đánh giá của hai thế liền nhau.
  if (mode === 'free' && onMain && cached && !cached.partial && state.evals[state.ply] !== cached) {
    state.evals[state.ply] = cached;
    judgeAround(state.game, state.evals, state.judged, state.ply);
  }
  const current = cached?.deep ? cached : (onMain && state.evals[state.ply]) || cached || null;
  const lastMine = practicing && state.ply && moverAt(state.ply - 1) === state.drill.side && !state.drill.revealed;
  const judged = !onMain || !state.ply ? null : lastMine ? { kind: 'best' } : (mode !== 'drill' && state.judged[state.ply - 1]) || null;

  if (board.track(moves)) focus = -1;
  updateTactics(fen, mode);
  const targets = state.selected === null ? [] : canPremove() ? premoveTargets(state.selected) : pos.legalMoves().filter((m) => (m & 127) === state.selected).map((m) => (m >> 7) & 127);
  board.draw({
    sq: pos.sq, lastMove: moves.at(-1), kind: judged?.kind, targets: new Set(targets), checked: pos.inCheck() ? pos.kingSq[pos.side] : -1, kings: kingMarks(),
    ...arrowsOf({ mode, current, judged }),
  });
  board.drawPromo(pos.side);
  // Đang đấu hoặc giải đố thì không để lộ đánh giá của máy.
  const hideEval = playing || practicing;
  if (hideEval) players.drawEval(null); else if (current) players.drawEval(current.score);
  players.draw(pos);

  panel.draw({ mode, pos, fen, current, judged, tactics: shownTactics, focus });
  review.drawReport();
  review.drawLines(fen, current, usingStockfish() ? 'Stockfish' : 'MyOwnEngine', live.busy(key));
  if (!$('moves').hidden) drawMoves();
  review.drawGraph();

  live.coachLoop();
  const want = !state.analyzing && !practicing && !(playing && !state.hint) && !(mode === 'review' && state.tab === 'report') && !(mode === 'over' && state.play.showResult);
  if (want && (!current || current.partial) && pos.legalMoves().length) live.watch(request, key);
  else if (!want || !live.busy(key)) live.stop();
}

// Giữa lúc bấm một nút thì hoãn vẽ lại: thay nút dưới tay người dùng sẽ làm mất cú bấm.
let pressing = false, waiting = false;
window.addEventListener('pointerdown', (e) => { pressing = !!e.target.closest?.('button, a, summary, label, input, select, textarea') && !e.target.closest('#board-wrap, .palette'); }, true);
const release = () => { pressing = false; if (waiting) render(); };
window.addEventListener('pointerup', () => setTimeout(release));
window.addEventListener('pointercancel', release);

// Mở bàn cờ hay đổi thẻ thì cuộn về đầu. readAt: chỗ đang đọc trước khi rời một trang, để quay lại đúng chỗ đó.
let place = '', readAt = 0;
function settle(now) {
  if (now === place) return;
  if (place === 'page') readAt = Math.max(document.scrollingElement.scrollTop, $('page').scrollTop);
  place = now;
  if (now !== 'page') $('game').scrollTop = document.scrollingElement.scrollTop = 0;
}

function render() {
  if (pressing) { waiting = true; return; }
  waiting = false;
  syncRoute();
  const mode = state.view === 'board' ? modeOf() : '', tab = mode === 'review' ? state.tab : '';
  settle(state.view === 'page' ? 'page' : `${state.view} ${mode} ${tab}`);
  Object.assign(document.body.dataset, { view: state.view, page: state.page, mode, tab });
  for (const link of document.querySelectorAll('#nav [data-page]')) link.classList.toggle('active', state.view === 'page' && link.dataset.page === state.page);
  for (const name of Object.keys(PAGES)) if (name !== 'play') $(`page-${name}`).hidden = state.view !== 'page' || state.page !== name;
  $('setup').hidden = state.view !== 'page' || state.page !== 'play';
  $('game').hidden = state.view !== 'board';
  $('editor').hidden = state.view !== 'editor';
  $('controls').hidden = state.view !== 'board' || !!state.drill?.race;
  $('share').hidden = state.view !== 'board' || modeOf() === 'play';
  if (state.view === 'board') drawBoard();
  else {
    live.stop();
    $('result').hidden = true;
    online.draw();
    if (state.view === 'editor') {
      $('title').textContent = 'Xếp thế cờ';
      const pos = new Position();
      board.draw({ sq: editor.men() });
      players.draw(Object.assign(pos, { sq: editor.men() }), {});
      players.drawEval(null);
      editor.draw();
    } else if (state.page === 'play') {
      $('title').textContent = 'Chơi';
      drawPlay();
    }
  }
  $('title').classList.toggle('long', $('title').textContent.length > 20); // tên dài thì chữ nhỏ hơn, hai dòng
  drawTitle();
}
const drawTitle = () => { document.title = document.hidden && play.active() && play.canMove() && state.play.color !== 'both' ? '● Đến lượt bạn!' : 'MyOwnEngine: chơi cờ, giải câu đố, học và phân tích ván'; };
document.addEventListener('visibilitychange', drawTitle);

// ---------- Điều khiển ----------

let auto = null;
function stopAuto() { clearInterval(auto); auto = null; drawAuto(); }
function drawAuto() { $('auto').replaceChildren(glyph(auto ? 'pause' : 'play')); }
function toggleAuto() {
  if (auto) return stopAuto();
  if (state.ply >= state.game.moves.length) jump(0);
  auto = setInterval(() => { if (state.view !== 'board' || state.ply >= state.game.moves.length || state.branch.length) stopAuto(); else step(1); }, 1000);
  return drawAuto();
}
const manual = (action) => () => { if (state.view !== 'board' || state.drill?.race) return; stopAuto(); action(); };
const flip = () => { state.flipped = !state.flipped; render(); };
const back = () => {
  const from = { drill: state.drill?.kind === 'puzzle' && !state.drill.exit ? 'puzzle' : 'learn', lesson: 'learn', review: 'review', free: 'review', play: state.play?.lesson ? 'learn' : 'play', over: state.play?.lesson ? 'learn' : 'play' };
  if (state.view === 'editor') return openPage('review');
  if (state.view !== 'board') return openPage('home');
  if (state.drill?.exit) return state.drill.exit();
  if (state.drill?.close) return state.drill.close();
  return openPage(from[modeOf()]);
};

$('first').onclick = manual(() => jump(0));
$('prev').onclick = manual(() => step(-1));
$('next').onclick = manual(() => step(1));
$('last').onclick = manual(() => jump(Infinity));
$('auto').onclick = () => toggleAuto();
$('back').onclick = back;
$('flip').onclick = flip;
$('share').onclick = share;
for (const node of document.querySelectorAll('[data-open-settings]')) node.onclick = () => openSettings();
for (const tab of $('review-tabs').children) tab.onclick = () => { state.tab = tab.dataset.tab; if (state.tab === 'moves' && !state.ply) jump(1); else render(); };
new ResizeObserver(() => review.drawGraph()).observe($('graph').parentElement);

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || state.view === 'page') return;
  const action = {
    ArrowLeft: manual(() => step(-1)), ArrowRight: manual(() => step(1)), ArrowUp: manual(() => jump(0)), ArrowDown: manual(() => jump(Infinity)),
    f: flip, t: () => setPref('tactics', !prefs.tactics), ' ': e.target.matches('button, a, summary') ? null : manual(toggleAuto),
    Escape: () => { if (state.play?.showResult) state.play.showResult = false; unselect(); render(); },
  }[e.key];
  if (action) { e.preventDefault(); action(); }
});

// ---------- Khởi động ----------

const bright = matchMedia('(prefers-color-scheme: light)');
function applyLook() {
  document.body.dataset.board = prefs.board;
  const theme = prefs.theme === 'auto' ? (bright.matches ? 'light' : 'dark') : prefs.theme;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name=theme-color]').content = theme === 'light' ? '#ffffff' : '#0b1416';
  $('nav-face').replaceChildren(faceBox(prefs.face));
}
bright.addEventListener('change', applyLook);
for (const node of document.querySelectorAll('[data-icon]')) node.prepend(glyph(node.dataset.icon));
onPref((key) => {
  applyLook();
  if (['engine', 'speed', 'lines'].includes(key)) live.clear();
  if (key === 'engine' && state.view === 'board' && modeOf() === 'review') analyzer.start();
  if (key === 'engine' && state.free) Object.assign(state, { evals: [], judged: [] });
  // Đổi tên ngay trong trang thì không vẽ lại trang, kẻo mất nút đang bấm.
  if (state.view === 'page' && key !== 'name' && key !== 'face') DRAW_PAGE[state.page]();
  render();
});
applyLook();

await initEngines().catch((e) => toast(`Không mở được engine: ${e.message}`, true));
await applyRoute();
if (!secretIn(location.hash)) online.restore().then((found) => { if (found && !online.inGame()) { setup.mode('friend'); openPage('play'); } });
loadOpeningNames().then(render, () => {});
// Nạp sẵn hình sẽ cần khi vào bàn cờ, lúc trình duyệt đang rảnh.
setTimeout(() => preload([...allPieces(), ...['calm', 'happy', 'wow', 'worry', 'think'].map((mood) => `web/art/owl-${mood}.webp`)]), 1200);
// Giữ sẵn cả trang để lần sau mở nhanh; đợi trang hiện xong đã rồi mới tải.
const keep = () => navigator.serviceWorker?.register('/sw.js').catch(() => {});
if (HOSTED && document.readyState === 'complete') keep(); else if (HOSTED) window.addEventListener('load', keep);
