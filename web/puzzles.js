// Câu đố: kho câu, chọn câu hợp trình độ, các chế độ giải và trang Câu đố.
import { TACTIC_LESSONS, THEME_GROUPS } from '../src/lessons.js';
import { THEMES } from '../src/tactics.js';
import { art, owl } from './art.js';
import { puzzleStats, recordPuzzle, savePuzzleStats, today } from './store.js';
import { $, button, el, glyph, miniBoard, toast } from './ui.js';

const RUSH_MS = 180000, STRIKES = 3;
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// ---------- Kho câu, nạp khi cần ----------

let bank = [], loading = null;
export function loadPuzzles() {
  return loading ??= import('../src/puzzles.js').then(({ PUZZLES, KEYS, CODES }) => {
    bank = PUZZLES.split('\n').map((row) => {
      const [id, fen, moves, rating, codes] = row.split('|');
      return { id, fen: `${fen} 0 1`, moves: moves.split(' '), rating: Number(rating), themes: [...codes].map((c) => KEYS[CODES.indexOf(c)]) };
    });
    return bank;
  }).catch((e) => { loading = null; throw e; });
}
const solver = (p) => (p.fen.split(' ')[1] === 'w' ? 'b' : 'w'); // nước đầu trong mỗi câu là của đối phương
const themeNames = (p) => p.themes.map((t) => TACTIC_LESSONS[t].name);

// Mỗi ngày một câu, như nhau với mọi người.
export function dailyPuzzle() {
  const list = bank.filter((p) => p.rating >= 1000 && p.rating < 1600);
  return list[(today() * 7919) % list.length];
}

// Khối "Câu đố hôm nay", dùng ở trang chủ và trang Câu đố.
export function dailyCard(onclick) {
  const done = puzzleStats.daily === today(), board = miniBoard(''), side = el('small', { textContent: 'Mỗi ngày một câu mới' });
  loadPuzzles().then(() => {
    const p = dailyPuzzle(), mine = solver(p);
    board.replaceWith(miniBoard(p.fen, mine === 'b'));
    side.textContent = `${mine === 'w' ? 'Trắng' : 'Đen'} đi và thắng · ${p.rating} điểm`;
  }, () => {});
  return el('div', { className: 'box daily' },
    el('div', { className: 'box-head' }, art('daily'), el('div', {}, el('h2', { textContent: 'Câu đố hôm nay' }), side)),
    el('button', { type: 'button', className: 'board-button', onclick, ariaLabel: 'Mở câu đố hôm nay' }, board),
    done ? button('Đã giải, xem lại', onclick, 'wide', 'check') : button('Giải ngay', onclick, 'primary wide', 'play'));
}

// showPage(top): về trang Câu đố; top: cuộn lên đầu trang.
export function createPuzzles({ state, drill, render, showPage }) {
  const root = $('page-puzzle');
  let session = null; // { mode, theme, score, strikes, used, wrong, trail, endsAt, timer }
  let summary = null; // kết quả lượt đua vừa xong

  const racing = () => session?.mode === 'rush' || session?.mode === 'survival';
  const left = () => Math.max(0, session.endsAt - Date.now());

  // Bảng điểm lượt đua. Đồng hồ được cập nhật riêng, xem tick.
  function drawRace() {
    const { mode, score, strikes, trail } = session, timed = mode === 'rush', cell = (className, value, label) => el('div', { className }, value, el('small', { textContent: label }));
    $('race').replaceChildren(...[
      el('div', { className: 'race-stats' },
        timed && cell('race-time', el('b', { id: 'race-clock' }), 'còn lại'),
        cell('race-score', el('b', { textContent: score }), 'câu đúng'),
        cell('race-lives', el('span', { role: 'img', ariaLabel: `Còn ${STRIKES - strikes} lượt sai` }, ...Array.from({ length: STRIKES }, (_, i) => el('i', { className: i < STRIKES - strikes ? '' : 'lost' }, glyph('heart')))), `kỷ lục ${puzzleStats[mode]}`)),
      timed && el('progress', { id: 'race-left', max: RUSH_MS }),
      trail.length > 0 && el('div', { className: 'trail' }, ...trail.map(({ rating, success }) => el('span', { className: success ? 'right' : 'wrong' }, glyph(success ? 'check' : 'close'), String(rating)))),
    ].filter(Boolean));
    tick();
  }
  function tick() {
    if (session.mode !== 'rush') return;
    const s = Math.ceil(left() / 1000), clock = $('race-clock');
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    clock.parentElement.classList.toggle('hurry', s <= 20);
    $('race-left').value = left();
  }

  function choose() {
    if (session.queue) return session.queue.shift();
    if (session.mode === 'daily') return dailyPuzzle();
    const seen = new Set(racing() ? session.used : puzzleStats.seen);
    const list = session.theme ? bank.filter((p) => p.themes.includes(session.theme)) : bank;
    const fresh = list.filter((p) => !seen.has(p.id));
    // Đua: khó dần. Còn lại: gần với trình độ người giải.
    const target = racing() ? 400 + session.score * 50 : puzzleStats.rating;
    return pick([...(fresh.length ? fresh : list)].sort((a, b) => Math.abs(a.rating - target) - Math.abs(b.rating - target)).slice(0, 30));
  }

  function show(p) {
    const current = session, theme = TACTIC_LESSONS[session.theme ?? p.themes[0]];
    let counted = false;
    const count = (d, success) => {
      if (counted || session !== current) return;
      counted = true;
      if (!success) session.wrong.push(p);
      if (racing()) {
        if (success) session.score++; else session.strikes++;
        session.used.push(p.id);
        session.trail.push({ rating: p.rating, success });
        drawRace();
        if (session.strikes >= STRIKES) { d.revealed = true; setTimeout(() => { if (session === current) stopRace(); }, 900); return; }
        if (!success) d.revealed = true; // khóa bàn cờ, sang câu khác
        setTimeout(() => { if (session === current && state.drill) next(); }, success ? 400 : 900);
        return;
      }
      if (session.mode === 'again') return;
      const delta = recordPuzzle({ key: p.id, rating: p.rating, theme: session.theme ?? p.themes[0], success });
      if (session.mode === 'daily') { puzzleStats.daily = today(); savePuzzleStats(); }
      d.scoreText = [['star', `${puzzleStats.rating} (${delta >= 0 ? '+' : ''}${delta})`, delta >= 0 ? 'up' : 'down']];
    };
    const more = !racing() && session.mode !== 'daily' && (!session.queue || session.queue.length);
    drill.puzzle({
      title: session.theme ? theme.name : session.mode === 'daily' ? 'Câu đố hôm nay' : session.mode === 'rush' ? 'Đua 3 phút' : session.mode === 'survival' ? 'Sinh tồn' : 'Câu đố',
      fen: p.fen, solution: p.moves, side: solver(p), scoreText: racing() ? '' : [['star', puzzleStats.rating]],
      names: { w: 'Trắng', b: 'Đen' }, race: racing(), stop: stopRace,
      idea: session.theme ? theme.text : racing() && !session.trail.length ? 'Câu sau khó hơn câu trước. Sai ba câu là dừng.' : '',
      doneText: `Câu ${p.rating} điểm · ${themeNames(p).slice(0, 3).join(', ')}.`,
      onWrong: (d) => count(d, false),
      onDone: (d) => count(d, d.mistakes === 0),
      next: more ? next : null, close: racing() ? null : leavePage,
    });
  }
  const next = () => show(choose());
  const leavePage = (top) => { end(); drill.leave(); state.game = null; showPage(top === true); };

  // mode: 'rated' | 'daily' | 'theme' | 'rush' | 'survival' | 'again' (làm lại các câu trong queue, không tính điểm)
  async function begin(mode, { theme, queue } = {}) {
    try { await loadPuzzles(); } catch { toast('Chưa tải được kho câu đố. Kiểm tra mạng rồi thử lại.', true); return; }
    end();
    summary = null;
    const current = session = { mode, theme, queue: queue && [...queue], score: 0, strikes: 0, used: [], wrong: [], trail: [], endsAt: Date.now() + RUSH_MS };
    if (racing()) {
      session.timer = setInterval(() => {
        // Người dùng đã sang việc khác thì bỏ lượt đua.
        if (session !== current || !state.drill) { clearInterval(current.timer); if (session === current) session = null; return; }
        tick();
        if (mode === 'rush' && !left()) stopRace();
      }, 250);
      drawRace();
    }
    next();
  }

  function stopRace() {
    if (!session) return;
    const { mode, score, wrong } = session, record = score > puzzleStats[mode];
    if (record) { puzzleStats[mode] = score; savePuzzleStats(); }
    summary = { mode, score, wrong, record };
    leavePage(true);
  }
  function end() { clearInterval(session?.timer); session = null; }

  // ---------- Trang Câu đố ----------

  const MODES = { rush: ['Đua 3 phút', 'Giải càng nhiều càng tốt, sai 3 câu là dừng', 'rush', 'tint-red'], survival: ['Sinh tồn', 'Không giới hạn giờ, sai 3 câu là dừng', 'heart', 'tint-pink'] };
  const GROUP_ART = ['icon-king', 'knight', 'queen', 'target', 'rook'];
  const fact = (value, label) => el('div', {}, el('b', { textContent: value }), el('small', { textContent: label }));

  function drawSummary() {
    const { mode, score, wrong, record } = summary, best = record && score > 0;
    return el('div', { className: 'box summary' }, best ? art('trophy') : owl(score >= 5 ? 'happy' : 'calm'),
      el('div', {}, el('h2', { textContent: `${MODES[mode][0]}: ${score} câu` }), el('p', { textContent: best ? 'Kỷ lục mới! Giữ phong độ nhé.' : `Kỷ lục của bạn: ${puzzleStats[mode]} câu.` })),
      el('div', { className: 'actions' }, wrong.length > 0 && button(`Làm lại ${wrong.length} câu sai`, () => begin('again', { queue: wrong }), '', 'redo'), button('Chơi lại', () => begin(mode), 'primary', 'play')));
  }

  function themeCard(id) {
    const t = TACTIC_LESSONS[id], [won, lost] = puzzleStats.themes[id] ?? [0, 0], total = won + lost;
    return el('button', { type: 'button', className: 'tile theme', title: t.text, onclick: () => begin('theme', { theme: id }) },
      el('b', { textContent: t.name }), el('progress', { max: 1, value: total ? won / total : 0 }), el('small', { textContent: total ? `Đúng ${won}/${total} câu` : 'Chưa làm' }));
  }

  function draw() {
    const s = puzzleStats, total = s.solved + s.failed;
    root.replaceChildren(...[
      el('div', { className: 'page-head' }, el('h1', { textContent: 'Câu đố chiến thuật' }), el('p', { textContent: 'Thế cờ lấy từ ván thật. Tìm nước đi mạnh nhất.' })),
      summary && drawSummary(),
      el('div', { className: 'puzzle-top' },
        el('div', { className: 'box rated tint-orange' }, art('puzzle'),
          el('div', { className: 'score' }, el('small', { textContent: 'Điểm câu đố của bạn' }), el('strong', { textContent: s.rating })),
          el('div', { className: 'facts' }, fact(total ? `${Math.round((s.solved / total) * 100)}%` : '–', `đúng / ${total} câu`), fact(s.streak, 'đúng liên tiếp'), fact(s.bestStreak, 'kỷ lục')),
          button('Giải câu đố', () => begin('rated'), 'primary big wide', 'play'),
          el('p', { className: 'muted', textContent: 'Độ khó tự theo trình độ của bạn: giải đúng thì điểm tăng, câu sau khó hơn.' })),
        dailyCard(() => begin('daily')),
        el('div', { className: 'races' }, ...Object.entries(MODES).map(([mode, [name, note, picture, tint]]) => el('button', { type: 'button', className: `tile race ${tint}`, onclick: () => begin(mode) },
          art(picture), el('b', { textContent: name }), el('small', { textContent: note }), el('em', {}, glyph('crown'), `Kỷ lục ${s[mode]}`))))),
      el('h2', { className: 'section', textContent: 'Luyện theo chủ đề' }),
      ...THEME_GROUPS.map((name, i) => el('div', { className: 'theme-group' }, el('h3', {}, art(GROUP_ART[i]), name), el('div', { className: 'tiles' }, ...Object.keys(TACTIC_LESSONS).filter((id) => TACTIC_LESSONS[id].group === i).map(themeCard)))),
    ].filter(Boolean));
  }

  // Chủ đề nên luyện, từ những đòn hay bỏ lỡ nhất. missed: { chủ đề của tactics.js: số lần }
  const LESSON = { mate: 'mate2', doublecheck: 'discovered' };
  function adviceButtons(missed) {
    return Object.entries(missed).filter(([t]) => TACTIC_LESSONS[LESSON[t] ?? t]).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([t, n]) => button(`Luyện ${THEMES[t].toLowerCase()} (${n})`, () => begin('theme', { theme: LESSON[t] ?? t }), '', 'target'));
  }

  return { draw, begin, end, adviceButtons };
}
