// Ba trang: Học, Câu đố, Hồ sơ. Vẽ danh sách và điều khiển thứ tự bài.
import { OPENINGS, GAMES } from '../src/openings.js';
import { ENDGAMES, STRATEGY, TACTIC_LESSONS } from '../src/lessons.js';
import { PUZZLES } from '../src/puzzles.js';
import { THEMES } from '../src/tactics.js';
import { isLearned, markLearned, learnedCount, puzzleStats, savePuzzleStats, recordPuzzle, profile } from './store.js';

const LEVEL = ['', 'Dễ', 'Vừa', 'Khó'];
const TABS = [['opening', 'Khai cuộc'], ['gambit', 'Gambit'], ['trap', 'Bẫy'], ['tactic', 'Chiến thuật'], ['endgame', 'Tàn cuộc'], ['strategy', 'Chiến lược'], ['game', 'Ván mẫu']];
const RUSH_MS = 180000, STRIKES = 3;

const lineId = (o, i) => `${o.id}/${i}`;
const keyOf = (p) => p[0].split(' ').slice(0, 2).join(' ');
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function createLearn({ $, el, drill, state, render, startEndgame, showPosition, openGame, setStatus }) {
  let tab = localStorage.getItem('learn-tab') ?? 'opening';
  let session = null; // { mode, theme, score, strikes, endsAt, timer }

  const button = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, className, onclick });
  const tick = (id) => (isLearned(id) ? '✓ ' : '');

  // ---------- Học ----------

  function openLine(o, i, mode = 'study') {
    session = null;
    const [name, text, side] = o.lines[i];
    drill.line({
      title: `${o.name}: ${name}`, idea: o.idea, text, side: side ?? o.side, over: o.cat === 'trap' || o.cat === 'game',
      onDone: (d) => { if (!d.mistakes) { markLearned(lineId(o, i)); render(); } },
      next: () => {
        if (o.lines[i + 1]) return openLine(o, i + 1);
        const all = [...OPENINGS, ...GAMES].filter((x) => x.cat === o.cat);
        openLine(all[(all.indexOf(o) + 1) % all.length], 0);
      },
    }, mode);
  }

  const openingCard = (o) => el('details', { className: 'card' },
    el('summary', {}, el('b', { textContent: o.name }), el('small', { textContent: `${o.cat === 'game' ? '' : o.side === 'w' ? 'Cho Trắng · ' : 'Cho Đen · '}${LEVEL[o.level]} · ${o.lines.filter((_, i) => isLearned(lineId(o, i))).length}/${o.lines.length} đã thuộc` })),
    el('p', { textContent: o.idea }),
    ...o.lines.map(([name], i) => el('div', { className: 'lesson-row' },
      button(tick(lineId(o, i)) + name, () => openLine(o, i)), button('Luyện', () => openLine(o, i, 'practice'), 'small'))));

  const simpleCard = (id, title, note, text, action) => {
    const node = el('button', { type: 'button', className: 'card plain', onclick: action },
      el('b', { textContent: tick(id) + title }), el('small', { textContent: note }), el('span', { textContent: text }));
    return node;
  };

  function renderLearn() {
    $('learn-tabs').replaceChildren(...TABS.map(([id, name]) => button(name, () => {
      tab = id;
      localStorage.setItem('learn-tab', id);
      renderLearn();
      $('learn-list').scrollTop = 0;
    }, tab === id ? 'active' : '')));
    const query = $('learn-search').value.trim().toLowerCase();
    const match = (...texts) => !query || texts.join(' ').toLowerCase().includes(query);
    let nodes = [];
    if (['opening', 'gambit', 'trap', 'game'].includes(tab)) {
      let group = '';
      for (const o of tab === 'game' ? GAMES : OPENINGS.filter((x) => x.cat === tab)) {
        if (!match(o.name, o.idea, ...o.lines.map((l) => l[0]))) continue;
        if (o.group && o.group !== group) nodes.push(el('h3', { textContent: group = o.group }));
        nodes.push(openingCard(o));
      }
    } else if (tab === 'endgame') {
      nodes = ENDGAMES.filter((e) => match(e.name, e.text)).map((e) =>
        simpleCard(e.id, e.name, `${LEVEL[e.level]} · ${e.goal === 'win' ? 'Phải thắng' : 'Phải giữ hòa'} · cầm ${e.side === 'w' ? 'Trắng' : 'Đen'}`, e.text, () => { session = null; startEndgame(e); }));
    } else if (tab === 'strategy') {
      nodes = STRATEGY.filter((s) => match(s.name, ...s.text)).map((s) =>
        simpleCard(s.id, s.name, LEVEL[s.level], s.text[0], () => { session = null; markLearned(s.id); showPosition(s); }));
    } else {
      nodes = Object.entries(TACTIC_LESSONS).filter(([, t]) => match(t.name, t.text)).map(([id, t]) => {
        const count = PUZZLES.filter((p) => p[2] === id || p[4].includes(id)).length;
        const [won, lost] = puzzleStats.themes[id] ?? [0, 0];
        return simpleCard('', t.name, `${LEVEL[t.level]} · ${count} câu${won + lost ? ` · đúng ${Math.round((won / (won + lost)) * 100)}%` : ''}`, t.text, () => begin('theme', id));
      });
    }
    $('learn-list').replaceChildren(...(nodes.length ? nodes : [el('p', { textContent: 'Không tìm thấy bài nào.' })]));
  }

  // ---------- Câu đố ----------

  function choose() {
    if (session.mode === 'daily') return PUZZLES[Math.floor(Date.now() / 86400000) * 7919 % PUZZLES.length];
    let list = PUZZLES;
    if (session.mode === 'theme') list = PUZZLES.filter((p) => p[2] === session.theme || p[4].includes(session.theme));
    const seen = new Set(session.mode === 'rush' || session.mode === 'survival' ? session.used : puzzleStats.seen);
    const fresh = list.filter((p) => !seen.has(keyOf(p)));
    if (fresh.length) list = fresh;
    // Đua: khó dần. Còn lại: gần với trình độ người giải.
    const target = session.used ? 450 + session.score * 60 : puzzleStats.rating;
    const near = [...list].sort((a, b) => Math.abs(a[3] - target) - Math.abs(b[3] - target));
    return pick(near.slice(0, 8));
  }

  const racing = () => session?.mode === 'rush' || session?.mode === 'survival';
  const left = () => Math.max(0, session.endsAt - Date.now());
  const scoreText = () => {
    if (!racing()) return `Điểm ${puzzleStats.rating}`;
    const s = Math.ceil(left() / 1000);
    return `${session.mode === 'rush' ? `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · ` : ''}✔ ${session.score} · ${'✖'.repeat(session.strikes)}${'·'.repeat(STRIKES - session.strikes)}`;
  };

  function next() {
    const current = session;
    const p = choose();
    const lesson = TACTIC_LESSONS[p[2]];
    let counted = false;
    const count = (d, success) => {
      if (counted || session !== current) return;
      counted = true;
      if (racing()) {
        if (success) session.score++; else session.strikes++;
        session.used.push(keyOf(p));
        d.scoreText = scoreText();
        if (session.strikes >= STRIKES) return stopRace();
        setTimeout(() => { if (session === current && state.drill) next(); }, success ? 350 : 900);
        return;
      }
      const delta = recordPuzzle({ key: keyOf(p), rating: p[3], theme: p[2], success });
      if (session.mode === 'daily') { puzzleStats.daily = new Date().toDateString(); savePuzzleStats(); }
      d.scoreText = `Điểm ${puzzleStats.rating} (${delta >= 0 ? '+' : ''}${delta})`;
    };
    drill.puzzle({
      title: 'Câu đố', fen: p[0], solution: p[1].split(' '), scoreText: scoreText(),
      idea: session.mode === 'theme' ? lesson.text : 'Tìm nước tốt nhất.',
      doneText: `Chủ đề: ${lesson.name}. ${lesson.text}`,
      onWrong: (d) => { count(d, false); render(); },
      onDone: (d) => { count(d, d.mistakes === 0); render(); },
      next: racing() || session.mode === 'daily' ? null : next,
    });
  }

  function begin(mode, theme) {
    clearInterval(session?.timer);
    if (!PUZZLES.length) return setStatus('Chưa có câu đố nào.', true);
    session = { mode, theme };
    if (mode === 'rush' || mode === 'survival') {
      const current = Object.assign(session, { score: 0, strikes: 0, used: [], endsAt: Date.now() + RUSH_MS });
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
    clearInterval(session.timer);
    const { mode, score } = session;
    const best = puzzleStats[mode] < score;
    if (best) { puzzleStats[mode] = score; savePuzzleStats(); }
    session = null;
    drill.leave();
    state.game = null;
    state.ply = 0;
    state.flipped = false;
    state.view = 'import';
    $('puzzle-result').hidden = false;
    $('puzzle-result').textContent = `Bạn giải được ${score} câu${best && score ? ', kỷ lục mới! 🎉' : `. Kỷ lục: ${puzzleStats[mode]}.`}`;
    renderPuzzles();
    render();
  }

  function renderPuzzles() {
    const s = puzzleStats, total = s.solved + s.failed;
    const today = s.daily === new Date().toDateString();
    $('puzzle-head').replaceChildren(
      el('div', { className: 'big-number' }, el('b', { textContent: s.rating }), el('small', { textContent: 'điểm câu đố' })),
      el('div', { className: 'big-number' }, el('b', { textContent: total ? `${Math.round((s.solved / total) * 100)}%` : '–' }), el('small', { textContent: `đúng / ${total} câu` })),
      el('div', { className: 'big-number' }, el('b', { textContent: `🔥 ${s.streak}` }), el('small', { textContent: `chuỗi, kỷ lục ${s.bestStreak}` })));
    const mode = (title, note, action, className = '') => el('button', { type: 'button', className: `card plain ${className}`, onclick: action }, el('b', { textContent: title }), el('small', { textContent: note }));
    const start = (...args) => () => { $('puzzle-result').hidden = true; begin(...args); };
    $('puzzle-modes').replaceChildren(
      mode('🧩 Giải câu đố', 'Độ khó theo trình độ của bạn', start('rated'), 'primary'),
      mode('📅 Câu đố hôm nay', today ? 'Đã làm, mai có câu mới' : 'Mỗi ngày một câu', start('daily')),
      mode('⏱ Đua 3 phút', `Sai 3 câu là dừng · kỷ lục ${s.rush}`, start('rush')),
      mode('❤ Sinh tồn', `Không giới hạn giờ, sai 3 câu là dừng · kỷ lục ${s.survival}`, start('survival')));
    $('puzzle-themes').replaceChildren(...Object.entries(TACTIC_LESSONS).map(([id, t]) => button(t.name, start('theme', id))));
  }

  // ---------- Hồ sơ ----------

  // Chủ đề nên học, từ những đòn hay bỏ lỡ nhất.
  const lessonFor = (theme) => (theme === 'mate' || theme === 'backrank' ? 'mate2' : theme === 'doublecheck' ? 'discovered' : theme);
  function adviceButtons(missed) {
    const themes = Object.entries(missed).sort((a, b) => b[1] - a[1]).map(([t, n]) => [lessonFor(t), t, n]).filter(([id]) => TACTIC_LESSONS[id]);
    return themes.slice(0, 3).map(([id, t, n]) => button(`${THEMES[t]} (${n}) → luyện`, () => begin('theme', id)));
  }

  function renderProfile() {
    const p = profile, total = OPENINGS.reduce((n, o) => n + o.lines.length, 0);
    const learned = OPENINGS.reduce((n, o) => n + o.lines.filter((_, i) => isLearned(lineId(o, i))).length, 0);
    const number = (value, label) => el('div', { className: 'big-number' }, el('b', { textContent: value }), el('small', { textContent: label }));
    const advice = adviceButtons(p.missed);
    $('profile').replaceChildren(
      el('div', { className: 'numbers' }, number(p.rating, 'điểm đấu máy'), number(puzzleStats.rating, 'điểm câu đố'), number(`${p.win}/${p.draw}/${p.loss}`, 'thắng/hòa/thua')),
      el('div', { className: 'numbers' }, number(`${learned}/${total}`, 'biến khai cuộc'), number(`${learnedCount('eg-')}/${ENDGAMES.length}`, 'tàn cuộc'), number(`${learnedCount('st-')}/${STRATEGY.length}`, 'chiến lược')),
      ...(advice.length ? [el('h3', { textContent: 'Coach khuyên bạn luyện' }), el('div', { className: 'chips' }, ...advice)] : []),
      el('h3', { textContent: 'Ván đã chơi' }),
      ...(p.games.length ? p.games.map((g) => el('button', { type: 'button', className: 'game-row', onclick: () => openGame(g) },
        el('i', { className: g.points === 1 ? 'win' : g.points ? 'draw' : 'loss', textContent: g.points === 1 ? '+' : g.points ? '=' : '−' }),
        el('span', {}, `${g.color === 'w' ? 'Trắng' : 'Đen'} gặp ${g.botName}`, el('small', { textContent: `${g.reason} · ${Math.ceil(g.plies / 2)} nước · ${new Date(g.date).toLocaleDateString('vi-VN')}` })),
        el('b', { textContent: `${g.delta >= 0 ? '+' : ''}${g.delta}` }))) : [el('p', { textContent: 'Chưa có ván nào. Vào “Chơi” để bắt đầu.' })]),
      el('small', { className: 'credits', textContent: 'Dữ liệu chỉ lưu trong trình duyệt này.' }));
  }

  $('learn-search').oninput = renderLearn;
  return {
    renderPane: (name) => ({ learn: renderLearn, puzzle: renderPuzzles, profile: renderProfile }[name]?.()),
    adviceButtons,
    openOpening(id) {
      const o = OPENINGS.find((x) => x.id === id);
      if (o) openLine(o, 0);
    },
    endSession() { clearInterval(session?.timer); session = null; },
  };
}
