// Trang Học: luật cơ bản, khai cuộc, gambit, bẫy, tàn cuộc, chiến lược, ván mẫu.
import { OPENINGS, GAMES } from '../src/openings.js';
import { BASICS, ENDGAMES, STRATEGY } from '../src/lessons.js';
import { isLearned, markLearned, puzzleStats } from './store.js';
import { $, button, el, miniBoard } from './ui.js';

const LEVEL = ['', 'Dễ', 'Vừa', 'Khó'];
const TABS = [['basic', 'Cơ bản'], ['opening', 'Khai cuộc'], ['gambit', 'Gambit'], ['trap', 'Bẫy'], ['endgame', 'Tàn cuộc'], ['strategy', 'Chiến lược'], ['game', 'Ván mẫu']];
const lineId = (o, i) => `${o.id}/${i}`;
const lines = (cat) => (cat === 'game' ? GAMES : OPENINGS.filter((o) => o.cat === cat));

// Mã của mọi bài trong một mục, để tính tiến độ.
const idsOf = { basic: () => BASICS.map((b) => b.id), endgame: () => ENDGAMES.map((e) => e.id), strategy: () => STRATEGY.map((s) => s.id) };
const allIds = (tab) => idsOf[tab]?.() ?? lines(tab).flatMap((o) => o.lines.map((_, i) => lineId(o, i)));
export const progress = (tab) => { const ids = allIds(tab); return [ids.filter(isLearned).length, ids.length]; };

// startEndgame(e): đấu với máy từ thế tàn cuộc. showLesson(bài): mở bài đọc trên bàn cờ.
export function createLearn({ drill, render, startEndgame, showLesson, themes }) {
  const root = $('page-learn');
  let tab = localStorage.getItem('learn-tab') ?? 'basic', query = '';
  if (!TABS.some(([id]) => id === tab)) tab = 'basic';

  // ---------- Mở bài ----------

  function openLine(o, i, mode = 'study') {
    const [name, text, side] = o.lines[i];
    drill.line({
      title: `${o.name}: ${name}`, idea: o.idea, text, side: side ?? o.side, over: o.cat === 'trap' || o.cat === 'game',
      onDone: (d) => { if (!d.mistakes) markLearned(lineId(o, i)); },
      next: () => {
        if (o.lines[i + 1]) return openLine(o, i + 1);
        const all = lines(o.cat);
        openLine(all[(all.indexOf(o) + 1) % all.length], 0);
      },
    }, mode);
  }

  const after = (list, item) => list[(list.indexOf(item) + 1) % list.length];
  function openStrategy(s) {
    markLearned(s.id);
    showLesson({ ...s, next: () => openStrategy(after(STRATEGY, s)) });
  }
  function openBasic(b) {
    if (!b.tasks.length) markLearned(b.id);
    const next = () => openBasic(after(BASICS, b));
    const task = (i) => {
      const [fen, move, prompt] = b.tasks[i], last = i === b.tasks.length - 1;
      drill.puzzle({
        title: `${b.name}: bài tập ${i + 1}/${b.tasks.length}`, fen, solution: [move], prompt, scoreText: `${i + 1}/${b.tasks.length}`,
        onDone: () => { if (last) markLearned(b.id); }, next: last ? next : () => task(i + 1), close: () => openBasic(b),
      });
    };
    showLesson({ ...b, side: 'w', next, practice: b.tasks.length ? () => task(0) : null });
  }
  const openEndgame = (e) => startEndgame({ ...e, next: () => openEndgame(after(ENDGAMES, e)) });

  // ---------- Trang danh sách ----------

  const tick = (id) => (isLearned(id) ? '✓ ' : '');
  const openingCard = (o) => el('details', { className: 'card', open: !!query },
    el('summary', {}, el('b', { textContent: o.name }),
      el('small', { textContent: `${o.cat === 'game' ? '' : o.side === 'w' ? 'Cho Trắng · ' : 'Cho Đen · '}${LEVEL[o.level]} · ${o.lines.filter((_, i) => isLearned(lineId(o, i))).length}/${o.lines.length} đã thuộc` })),
    el('p', { textContent: o.idea }),
    ...o.lines.map(([name], i) => el('div', { className: 'lesson-row' },
      button(tick(lineId(o, i)) + name, () => openLine(o, i)), button('Luyện', () => openLine(o, i, 'practice'), 'small'))));
  const boardCard = (item, note, text, open) => el('button', { type: 'button', className: 'card with-board', onclick: open },
    miniBoard(item.fen, item.side === 'b'), el('span', {}, el('b', { textContent: tick(item.id) + item.name }), el('small', { textContent: note }), el('span', { textContent: text })));

  function cards(id) {
    const match = (...texts) => !query || texts.join(' ').toLowerCase().includes(query);
    if (id === 'basic') return BASICS.filter((b) => match(b.name, ...b.text)).map((b) => boardCard(b, b.tasks.length ? `${b.tasks.length} bài tập` : 'Bài đọc', b.text[0], () => openBasic(b)));
    if (id === 'endgame') return ENDGAMES.filter((e) => match(e.name, e.text)).map((e) => boardCard(e, `${LEVEL[e.level]} · ${e.goal === 'win' ? 'Phải thắng' : 'Phải giữ hòa'} · cầm ${e.side === 'w' ? 'Trắng' : 'Đen'}`, e.text, () => openEndgame(e)));
    if (id === 'strategy') return STRATEGY.filter((s) => match(s.name, ...s.text)).map((s) => boardCard(s, LEVEL[s.level], s.text[0], () => openStrategy(s)));
    const out = [];
    let group = '';
    for (const o of lines(id).filter((x) => match(x.name, x.idea, ...x.lines.map((l) => l[0])))) {
      if (o.group && o.group !== group) out.push(el('h3', { textContent: group = o.group }));
      out.push(openingCard(o));
    }
    return out;
  }

  function drawList() {
    const list = $('learn-list');
    // Đang tìm thì tìm trong mọi mục.
    const found = query ? TABS.flatMap(([id, name]) => { const c = cards(id); return c.length ? [el('h2', { textContent: name }), ...c] : []; }) : cards(tab);
    list.replaceChildren(...(found.length ? found : [el('p', { className: 'muted', textContent: 'Không tìm thấy bài nào.' })]));
  }

  // Bài nên học tiếp: đi từ dễ tới khó. Đã biết chơi thì bỏ qua phần luật.
  function nextLesson() {
    const novice = puzzleStats.rating < 900 && !OPENINGS.some((o) => isLearned(lineId(o, 0)));
    const basic = novice && BASICS.find((b) => !isLearned(b.id));
    if (basic) return { name: basic.name, kind: 'Luật cơ bản', fen: basic.fen, open: () => openBasic(basic) };
    for (const level of [1, 2, 3]) {
      for (const o of OPENINGS.filter((x) => x.level === level && x.cat === 'opening')) {
        const i = o.lines.findIndex((_, k) => !isLearned(lineId(o, k)));
        if (i >= 0) return { name: `${o.name}: ${o.lines[i][0]}`, kind: 'Khai cuộc', open: () => openLine(o, i) };
      }
      const e = ENDGAMES.find((x) => x.level === level && !isLearned(x.id));
      if (e) return { name: e.name, kind: 'Tàn cuộc', fen: e.fen, open: () => openEndgame(e) };
    }
    return null;
  }

  function draw() {
    const search = el('input', { type: 'search', value: query, placeholder: 'Tìm bài: Sicilian, gambit, đối vua…', autocomplete: 'off', ariaLabel: 'Tìm bài học' });
    search.oninput = () => { query = search.value.trim().toLowerCase(); drawList(); };
    const next = nextLesson();
    root.replaceChildren(...[
      el('h1', { textContent: 'Học cờ' }),
      next && el('button', { type: 'button', className: 'tile next', onclick: next.open }, el('small', { textContent: `Học tiếp · ${next.kind}` }), el('b', { textContent: next.name })),
      el('div', { className: 'tabs-line' }, ...TABS.map(([id, name]) => {
        const [done, total] = progress(id);
        const node = button(name, () => { tab = id; query = ''; localStorage.setItem('learn-tab', id); draw(); }, tab === id && !query ? 'active' : '');
        node.append(el('small', { textContent: `${done}/${total}` }));
        return node;
      }), button('Chiến thuật →', themes)),
      search, el('div', { id: 'learn-list', className: 'cards' }),
    ].filter(Boolean));
    drawList();
  }

  return {
    draw, nextLesson,
    openOpening(id) {
      const o = OPENINGS.find((x) => x.id === id);
      if (o) openLine(o, 0);
    },
  };
}
