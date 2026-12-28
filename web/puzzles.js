// Câu đố: kho câu, chọn câu hợp trình độ, các chế độ giải và trang Câu đố.
import { TACTIC_LESSONS, THEME_GROUPS } from '../src/lessons.js';
import { THEMES } from '../src/tactics.js';
import { puzzleStats, recordPuzzle, savePuzzleStats, today } from './store.js';
import { $, button, el, miniBoard, toast } from './ui.js';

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

// showPage(): về trang Câu đố.
export function createPuzzles({ state, drill, render, showPage }) {
  const root = $('page-puzzle');
  let session = null; // { mode, theme, score, strikes, used, wrong, endsAt, timer }
  let summary = null; // kết quả lượt đua vừa xong

  const racing = () => session?.mode === 'rush' || session?.mode === 'survival';
  const left = () => Math.max(0, session.endsAt - Date.now());

  function scoreText() {
    if (!racing()) return `★ ${puzzleStats.rating}`;
    const s = Math.ceil(left() / 1000);
    return `${session.mode === 'rush' ? `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · ` : ''}✔ ${session.score} · ${'✖'.repeat(session.strikes)}${'·'.repeat(STRIKES - session.strikes)}`;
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
        d.scoreText = scoreText();
        if (session.strikes >= STRIKES) { d.revealed = true; setTimeout(() => { if (session === current) stopRace(); }, 900); return; }
        if (!success) d.revealed = true; // khóa bàn cờ, sang câu khác
        setTimeout(() => { if (session === current && state.drill) next(); }, success ? 400 : 900);
        return;
      }
      if (session.mode === 'again') return;
      const delta = recordPuzzle({ key: p.id, rating: p.rating, theme: session.theme ?? p.themes[0], success });
      if (session.mode === 'daily') { puzzleStats.daily = today(); savePuzzleStats(); }
      d.scoreText = `★ ${puzzleStats.rating} (${delta >= 0 ? '+' : ''}${delta})`;
    };
    const more = !racing() && session.mode !== 'daily' && (!session.queue || session.queue.length);
    drill.puzzle({
      title: session.theme ? theme.name : session.mode === 'daily' ? 'Câu đố hôm nay' : 'Câu đố', fen: p.fen, solution: p.moves, side: solver(p), scoreText: scoreText(),
      names: { w: 'Trắng', b: 'Đen' }, race: racing(),
      idea: session.theme ? theme.text : '',
      doneText: `Câu ${p.rating} điểm · ${themeNames(p).slice(0, 3).join(', ')}.`,
      onWrong: (d) => count(d, false),
      onDone: (d) => count(d, d.mistakes === 0),
      next: more ? next : null, close: racing() ? null : leavePage,
    });
  }
  const next = () => show(choose());
  const leavePage = () => { end(); drill.leave(); state.game = null; showPage(); };

  // mode: 'rated' | 'daily' | 'theme' | 'rush' | 'survival' | 'again' (làm lại các câu trong queue, không tính điểm)
  async function begin(mode, { theme, queue } = {}) {
    try { await loadPuzzles(); } catch { toast('Chưa tải được kho câu đố. Kiểm tra mạng rồi thử lại.', true); return; }
    end();
    summary = null;
    const current = session = { mode, theme, queue: queue && [...queue], score: 0, strikes: 0, used: [], wrong: [], endsAt: Date.now() + RUSH_MS };
    if (racing()) {
      session.timer = setInterval(() => {
        // Người dùng đã sang việc khác thì bỏ lượt đua.
        if (session !== current || !state.drill) { clearInterval(current.timer); if (session === current) session = null; return; }
        state.drill.scoreText = scoreText();
        $('chip').textContent = state.drill.scoreText;
        if (mode === 'rush' && !left()) stopRace();
      }, 250);
    }
    next();
  }

  function stopRace() {
    const { mode, score, wrong } = session, record = score > puzzleStats[mode];
    if (record) { puzzleStats[mode] = score; savePuzzleStats(); }
    summary = { mode, score, wrong, record };
    leavePage();
  }
  function end() { clearInterval(session?.timer); session = null; }

  // ---------- Trang Câu đố ----------

  const MODES = { rush: ['⏱ Đua 3 phút', 'Giải càng nhiều càng tốt, sai 3 câu là dừng'], survival: ['❤ Sinh tồn', 'Không giới hạn giờ, sai 3 câu là dừng'] };
  const number = (value, label) => el('div', { className: 'number' }, el('b', { textContent: value }), el('small', { textContent: label }));

  function drawSummary() {
    const { mode, score, wrong, record } = summary;
    return el('div', { className: 'notice' },
      el('b', { textContent: `${MODES[mode][0]}: ${score} câu${record && score ? '. Kỷ lục mới! 🎉' : `. Kỷ lục: ${puzzleStats[mode]}`}` }),
      el('div', { className: 'actions' }, button('Chơi lại', () => begin(mode), 'primary'), wrong.length && button(`Làm lại ${wrong.length} câu sai`, () => begin('again', { queue: wrong }))));
  }

  function themeCard(id) {
    const t = TACTIC_LESSONS[id], [won, lost] = puzzleStats.themes[id] ?? [0, 0], total = won + lost;
    return el('button', { type: 'button', className: 'tile', title: t.text, onclick: () => begin('theme', { theme: id }) },
      el('b', { textContent: t.name }), el('small', { textContent: total ? `Đúng ${Math.round((won / total) * 100)}% / ${total} câu` : 'Chưa làm' }));
  }

  async function draw() {
    const s = puzzleStats, total = s.solved + s.failed, done = s.daily === today();
    const daily = el('button', { type: 'button', className: 'daily', onclick: () => begin('daily') }, el('span', {}, el('b', { textContent: 'Câu đố hôm nay' }), el('small', { textContent: done ? '✓ Đã làm, mai có câu mới' : 'Mỗi ngày một câu' })));
    root.replaceChildren(...[
      el('h1', { textContent: 'Câu đố chiến thuật' }),
      summary && drawSummary(),
      el('div', { className: 'columns' },
        el('div', { className: 'box' },
          el('div', { className: 'numbers' }, number(s.rating, 'điểm câu đố'), number(total ? `${Math.round((s.solved / total) * 100)}%` : '–', `đúng trong ${total} câu`), number(s.streak, `đúng liền, kỷ lục ${s.bestStreak}`)),
          button('🧩 Giải câu đố', () => begin('rated'), 'primary big'),
          el('p', { className: 'muted', textContent: 'Độ khó tự theo trình độ của bạn. Giải đúng thì điểm tăng, câu sau khó hơn.' }),
          ...Object.entries(MODES).map(([mode, [name, note]]) => el('button', { type: 'button', className: 'tile row', onclick: () => begin(mode) }, el('span', {}, el('b', { textContent: name }), el('small', { textContent: note })), el('em', { textContent: `Kỷ lục ${s[mode]}` })))),
        el('div', { className: 'box' }, daily)),
      el('h2', { textContent: 'Luyện theo chủ đề' }),
      ...THEME_GROUPS.flatMap((name, i) => [el('h3', { textContent: name }), el('div', { className: 'tiles' }, ...Object.keys(TACTIC_LESSONS).filter((id) => TACTIC_LESSONS[id].group === i).map(themeCard))]),
    ].filter(Boolean));
    try { await loadPuzzles(); } catch { return; }
    const p = dailyPuzzle();
    if (daily.isConnected) daily.prepend(miniBoard(p.fen, solver(p) === 'b'));
  }

  // Chủ đề nên luyện, từ những đòn hay bỏ lỡ nhất. missed: { chủ đề của tactics.js: số lần }
  const LESSON = { mate: 'mate2', doublecheck: 'discovered' };
  function adviceButtons(missed) {
    return Object.entries(missed).filter(([t]) => TACTIC_LESSONS[LESSON[t] ?? t]).sort((a, b) => b[1] - a[1]).slice(0, 3)
      .map(([t, n]) => button(`${THEMES[t]} (${n}) → luyện`, () => begin('theme', { theme: LESSON[t] ?? t })));
  }

  return { draw, begin, end, adviceButtons, solver };
}
