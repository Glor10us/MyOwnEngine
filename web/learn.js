// Trang Học: luật cơ bản, khai cuộc, gambit, bẫy, tàn cuộc, chiến lược, ván mẫu.
import { OPENINGS, GAMES } from '../src/openings.js';
import { BASICS, ENDGAMES, STRATEGY } from '../src/lessons.js';
import { parsePgn } from '../src/pgn.js';
import { art, owl } from './art.js';
import { isLearned, markLearned, puzzleStats } from './store.js';
import { $, button, el, emptyState, glyph, miniBoard } from './ui.js';

const LEVEL = ['', 'Dễ', 'Vừa', 'Khó'];
export const TABS = [['basic', 'Cơ bản', 'icon-pawn'], ['opening', 'Khai cuộc', 'knight'], ['gambit', 'Gambit', 'bishop'], ['trap', 'Bẫy', 'queen'], ['endgame', 'Tàn cuộc', 'icon-king'], ['strategy', 'Chiến lược', 'rook'], ['game', 'Ván mẫu', 'trophy']];
const lineId = (o, i) => `${o.id}/${i}`;
// Thế cờ cuối của biến đầu tiên, để vẽ lên thẻ của khai cuộc đó.
const pictures = new Map();
function pictureOf(o, i = 0) {
  const id = lineId(o, i);
  if (!pictures.has(id)) pictures.set(id, parsePgn(o.lines[i][1]).moves.at(-1).fen);
  return pictures.get(id);
}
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
      title: `${o.name.replace(/ \(.*\)/, '')}: ${name}`, idea: o.idea, text, side: side ?? o.side, over: o.cat === 'trap' || o.cat === 'game',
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

  const done = (id) => isLearned(id) && el('i', { className: 'learned', title: 'Đã học' }, glyph('check'));
  const level = (n) => el('small', { className: `pill level-${n}`, textContent: LEVEL[n] });
  const pill = (text, className = '') => el('small', { className: `pill ${className}`, textContent: text });
  // Thẻ có bàn cờ: hình, tên, các nhãn, một đoạn ngắn.
  const cardFace = (board, name, mark, pills, text) => [board, el('span', { className: 'card-text' }, el('b', {}, name, mark), el('span', { className: 'pills' }, ...pills), el('span', { className: 'excerpt', textContent: text }))];

  function openingCard(o) {
    const known = o.lines.filter((_, i) => isLearned(lineId(o, i))).length;
    const pills = [o.cat !== 'game' && el('small', { className: 'pill' }, el('u', { className: `dot ${o.side}` }), o.side === 'w' ? 'Cho Trắng' : 'Cho Đen'), level(o.level), pill(`${known}/${o.lines.length} ${o.cat === 'game' ? 'ván' : 'biến'}`)].filter(Boolean);
    return el('details', { className: 'card opening', open: !!query },
      el('summary', { className: 'with-board' }, ...cardFace(miniBoard(pictureOf(o), o.side === 'b'), o.name, known === o.lines.length && el('i', { className: 'learned', title: 'Đã học' }, glyph('check')), pills, o.idea), glyph('down')),
      ...o.lines.map(([name], i) => el('div', { className: 'lesson-row' },
        el('button', { type: 'button', onclick: () => openLine(o, i) }, done(lineId(o, i)) || glyph('play'), el('span', { textContent: name })), button('Luyện', () => openLine(o, i, 'practice'), 'small', 'target'))));
  }
  const boardCard = (item, pills, text, open) => el('button', { type: 'button', className: 'card with-board', onclick: open }, ...cardFace(miniBoard(item.fen, item.side === 'b'), item.name, done(item.id), pills, text));

  function cards(id) {
    const match = (...texts) => !query || texts.join(' ').toLowerCase().includes(query);
    if (id === 'basic') return BASICS.filter((b) => match(b.name, ...b.text)).map((b) => boardCard(b, [pill(b.tasks.length ? `${b.tasks.length} bài tập` : 'Bài đọc')], b.text[0], () => openBasic(b)));
    if (id === 'endgame') return ENDGAMES.filter((e) => match(e.name, e.text)).map((e) => boardCard(e, [pill(e.goal === 'win' ? 'Phải thắng' : 'Phải giữ hòa'), level(e.level), el('small', { className: 'pill' }, el('u', { className: `dot ${e.side}` }), e.side === 'w' ? 'Cầm Trắng' : 'Cầm Đen')], e.text, () => openEndgame(e)));
    if (id === 'strategy') return STRATEGY.filter((s) => match(s.name, ...s.text)).map((s) => boardCard(s, [level(s.level)], s.text[0], () => openStrategy(s)));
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
    list.replaceChildren(...(found.length ? found : [emptyState(owl('think'), 'Không tìm thấy bài nào', 'Thử một từ khác: Sicilian, gambit, đối vua, ghim…')]));
  }

  // Bài nên học tiếp: đi từ dễ tới khó. Đã biết chơi thì bỏ qua phần luật.
  function nextLesson() {
    const novice = puzzleStats.rating < 900 && !OPENINGS.some((o) => isLearned(lineId(o, 0)));
    const basic = novice && BASICS.find((b) => !isLearned(b.id));
    if (basic) return { name: basic.name, kind: 'Luật cơ bản', fen: basic.fen, open: () => openBasic(basic) };
    for (const level of [1, 2, 3]) {
      for (const o of OPENINGS.filter((x) => x.level === level && x.cat === 'opening')) {
        const i = o.lines.findIndex((_, k) => !isLearned(lineId(o, k)));
        if (i >= 0) return { name: `${o.name}: ${o.lines[i][0]}`, kind: 'Khai cuộc', fen: pictureOf(o, i), flipped: o.side === 'b', open: () => openLine(o, i) };
      }
      const e = ENDGAMES.find((x) => x.level === level && !isLearned(x.id));
      if (e) return { name: e.name, kind: 'Tàn cuộc', fen: e.fen, flipped: e.side === 'b', open: () => openEndgame(e) };
    }
    return null;
  }

  function draw() {
    const search = el('input', { type: 'search', value: query, placeholder: 'Tìm bài: Sicilian, gambit, đối vua…', autocomplete: 'off', ariaLabel: 'Tìm bài học' });
    search.oninput = () => { query = search.value.trim().toLowerCase(); drawList(); };
    const next = nextLesson();
    root.replaceChildren(...[
      el('div', { className: 'page-head with-search' }, el('div', {}, el('h1', { textContent: 'Học cờ' }), el('p', { textContent: 'Xem từng nước có lời giảng, rồi tự đi lại cho nhớ.' })), el('label', { className: 'search' }, glyph('search'), search)),
      next && el('button', { type: 'button', className: 'banner tint-teal', onclick: next.open }, miniBoard(next.fen, next.flipped),
        el('span', {}, el('small', { textContent: `Bài tiếp theo · ${next.kind}` }), el('b', { textContent: next.name })), el('span', { className: 'key' }, 'Học tiếp', glyph('right')), owl('happy')),
      el('div', { className: 'learn-tabs' }, ...TABS.map(([id, name, picture]) => {
        const [learned, total] = progress(id);
        return el('button', { type: 'button', className: tab === id && !query ? 'active' : '', onclick: () => { tab = id; query = ''; localStorage.setItem('learn-tab', id); draw(); } },
          art(picture), el('b', { textContent: name }), el('progress', { max: total, value: learned }), el('small', { textContent: `${learned}/${total}` }));
      }), el('button', { type: 'button', onclick: themes }, art('puzzle'), el('b', { textContent: 'Chiến thuật' }), el('small', { className: 'only', textContent: 'Câu đố theo chủ đề' }))),
      el('div', { id: 'learn-list', className: 'cards' }),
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
