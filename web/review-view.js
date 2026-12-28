// Phần xem lại ván: bảng tổng kết, các biến của máy, biểu đồ lợi thế.
import { CLASSES, estimateElo, formatScore, winPercent } from '../src/analysis.js';
import { uciLineToSan } from '../src/pgn.js';
import { PHASES, moveLabel, moverOf } from '../src/review.js';
import { $, button, el, icon, svg } from './ui.js';

const MIN_MOVES = 5; // ít nước hơn thì chưa đủ để ước tính Elo
const MARKED = new Set(['brilliant', 'great', 'inaccuracy', 'mistake', 'miss', 'blunder']);
export const isMarked = (kind) => MARKED.has(kind);

const GRADES = [[92, 'best'], [82, 'excellent'], [70, 'good'], [55, 'inaccuracy'], [38, 'mistake'], [0, 'blunder']];
const gradeOf = (accuracy) => GRADES.find(([from]) => accuracy >= from)[1];

let sanMemo = { key: '', text: [] };
// "12. Nf3 Nc6 13. d4" từ dãy UCI.
function numbered(fen, pv) {
  const [, side, , , , full] = fen.split(' ');
  return uciLineToSan(fen, pv.slice(0, 10)).map((san, i) => {
    const slot = i + (side === 'b' ? 1 : 0), n = Number(full) + Math.floor(slot / 2);
    return slot % 2 ? (i ? san : `${n}… ${san}`) : `${n}. ${san}`;
  }).join(' ');
}

export function createReviewView({ state, go, playMove, analyze, advice, share, deeper, faceOf }) {
  // ---------- Tổng kết ----------

  function working() {
    const { done, note } = state.analyzing;
    return [
      el('div', { className: 'working' },
        el('b', { textContent: 'Đang phân tích ván…' }),
        el('progress', { max: 1, value: done }),
        el('small', { textContent: note || `${Math.round(done * 100)}%` }),
        button('Dừng', () => analyze.stop())),
    ];
  }

  function table({ sides }) {
    const { headers } = state.game, cells = [];
    const row = (white, middle, black, cls = '') => {
      for (const [content, side] of [[white, 'w'], [middle, 'mid'], [black, 'b']]) cells.push(el('div', { className: `${side} ${cls}` }, ...[content].flat()));
    };
    const name = (color, fallback) => headers[color] || fallback;
    row([faceOf('w'), el('b', { textContent: name('White', 'Trắng') })], '', [faceOf('b'), el('b', { textContent: name('Black', 'Đen') })], 'names');
    const box = (side) => el('span', { className: `accuracy ${side}`, textContent: sides[side].accuracy === null ? '–' : sides[side].accuracy.toFixed(1) });
    row(box('w'), 'Độ chính xác', box('b'), 'tall');
    const elo = (side, header) => (sides[side].moves < MIN_MOVES ? '–' : `~${estimateElo(sides[side].accuracy, sides[side].moves, Number(headers[header]) || undefined)}`);
    row(elo('w', 'WhiteElo'), el('span', { textContent: 'Elo ván này', title: 'Ước tính từ độ chính xác của riêng ván này' }), elo('b', 'BlackElo'), 'tall elo');
    for (const [kind, { label }] of Object.entries(CLASSES)) {
      const [w, b] = [sides.w.counts[kind], sides.b.counts[kind]];
      if (kind === 'forced' && !w && !b) continue;
      const count = (n, color) => button(String(n), () => jump(kind, color), `count k-${kind} ${n ? '' : 'none'}`);
      row(count(w, 'w'), [icon(kind), label], count(b, 'b'));
    }
    for (const [phase, label] of Object.entries(PHASES)) {
      const [w, b] = [sides.w.phases[phase], sides.b.phases[phase]];
      if (w === null && b === null) continue;
      const grade = (v) => (v === null ? '–' : [icon(gradeOf(v)), v.toFixed(0)]);
      row(grade(w), label, grade(b), `phase ${phase === 'opening' ? 'first' : ''}`);
    }
    return el('div', { className: 'report-table' }, ...cells);
  }

  // Nhảy tới nước tiếp theo thuộc loại `kind` của một bên.
  function jump(kind, color) {
    const hits = state.judged.map((j, k) => k).filter((k) => state.judged[k]?.kind === kind && moverOf(state.game, k) === color);
    if (hits.length) go((hits.find((k) => k + 1 > state.ply) ?? hits[0]) + 1);
  }

  function drawReport() {
    const box = $('report');
    if (box.hidden) return;
    if (state.analyzing) return box.replaceChildren(...working());
    if (!state.report) {
      return box.replaceChildren(el('p', { textContent: 'Máy sẽ chấm từng nước, tìm chỗ hay, chỗ sai và giải thích.' }), button('Phân tích ván', () => analyze.start(), 'primary big'));
    }
    const { story, moments } = state.report;
    const chips = advice(state.missed ?? {});
    box.replaceChildren(
      ...(story ? [el('p', { className: 'story', textContent: story })] : []),
      table(state.report),
      button('Xem từng nước', () => go(state.ply || 1), 'primary big'),
      ...(moments.length ? [el('h3', { textContent: 'Điểm nhấn của ván' }), el('div', { className: 'chips' }, ...moments.map((k) => {
        const chip = button('', () => go(k + 1), 'moment');
        chip.append(icon(state.judged[k].kind), moveLabel(state.game, k));
        return chip;
      }))] : []),
      ...(chips.length ? [el('h3', { textContent: `Bài nên luyện cho ${state.viewer ? 'bạn' : state.flipped ? 'Đen' : 'Trắng'}` }), el('div', { className: 'chips' }, ...chips)] : []),
      el('div', { className: 'actions' }, button('Chia sẻ', share), button('Phân tích lại', () => analyze.start({ fresh: true }))));
  }

  // ---------- Các biến của máy ----------

  // busy: đang tính tiếp đúng thế này.
  function drawLines(fen, current, engineName, busy) {
    const box = $('engine-lines');
    if (box.hidden) return;
    const list = current?.lines ?? (current?.best ? [{ score: current.score, pv: current.pv }] : []);
    const key = `${fen}|${list.map((l) => l.pv.slice(0, 10).join('')).join('|')}`;
    if (sanMemo.key !== key) sanMemo = { key, text: list.map((l) => numbered(fen, l.pv)) };
    $('engine-info').textContent = current ? (current.depth ? `${engineName} · độ sâu ${current.depth}` : engineName) : `${engineName} đang tính…`;
    $('deeper').hidden = !list.length || current.partial || current.deep;
    $('deeper').disabled = busy;
    $('deeper').textContent = busy ? 'Đang tính sâu…' : 'Tính sâu hơn';
    $('deeper').onclick = deeper;
    $('engine-list').replaceChildren(...list.map((line, i) => el('button', { type: 'button', className: 'engine-line', title: 'Đi nước đầu của biến này', onclick: () => playMove(line.pv[0]) },
      el('b', { className: winPercent(line.score) >= 50 ? 'white' : 'black', textContent: formatScore(line.score) }), el('span', { textContent: sanMemo.text[i] }))));
  }

  // ---------- Biểu đồ ----------

  function drawGraph() {
    const graph = $('graph'), total = state.game?.moves.length ?? 0;
    if (graph.hasAttribute('hidden')) return;
    const width = graph.clientWidth, height = graph.clientHeight, ready = [];
    if (!width) return;
    for (let i = 0; i <= total; i++) if (state.evals[i]) ready.push(i);
    if (!ready.length) return graph.replaceChildren();
    graph.setAttribute('viewBox', `0 0 ${width} ${height}`);
    const x = (i) => (i / total) * width, y = (i) => height - (winPercent(state.evals[i].score) / 100) * height;
    const dots = state.judged.flatMap((j, k) => (j && isMarked(j.kind) && j.kind !== 'inaccuracy' && state.evals[k + 1]
      ? [svg('circle', { cx: x(k + 1), cy: Math.max(6, Math.min(height - 6, y(k + 1))), r: 4.5, class: `k-${j.kind}`, fill: 'var(--c)', stroke: '#262522', 'stroke-width': 1 })] : []));
    graph.replaceChildren(
      svg('polygon', { points: `${x(ready[0])},${height} ${ready.map((i) => `${x(i)},${y(i)}`).join(' ')} ${x(ready.at(-1))},${height}`, fill: '#f3f1ee' }),
      svg('line', { x1: 0, y1: height / 2, x2: width, y2: height / 2, stroke: '#8f8b84', 'stroke-width': 1 }),
      svg('line', { x1: x(state.ply), y1: 0, x2: x(state.ply), y2: height, stroke: '#3aa0ff', 'stroke-width': 2 }),
      ...dots);
  }

  // Bấm hoặc kéo trên biểu đồ để tua.
  const seek = (e) => {
    const box = $('graph').getBoundingClientRect(), total = state.game.moves.length;
    const ply = Math.round(Math.max(0, Math.min(1, (e.clientX - box.left) / box.width)) * total);
    if (ply !== state.ply || state.branch.length || state.tab === 'report') go(ply);
  };
  $('graph').addEventListener('pointerdown', (e) => { $('graph').setPointerCapture(e.pointerId); seek(e); });
  $('graph').addEventListener('pointermove', (e) => { if (e.buttons) seek(e); });

  return { drawReport, drawLines, drawGraph };
}
