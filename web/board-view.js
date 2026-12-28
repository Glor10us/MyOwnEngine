// Bàn cờ lớn: vẽ quân, tô ô, mũi tên, kéo thả, bảng chọn quân phong cấp, hiệu ứng trượt.
import { CLASSES } from '../src/analysis.js';
import { $, el, svg, glyph, icon, pieceImg, LETTERS } from './ui.js';
import { prefs } from './prefs.js';

export const squareOf = (name) => (name.charCodeAt(0) - 97) + (Number(name[1]) - 1) * 16;
export const nameOf = (sq) => String.fromCharCode(97 + (sq & 7)) + ((sq >> 4) + 1);

const SLIDE_MS = 170;
const COLORS = { best: '#2f8fe0', better: '#6fae3c', user: '#f5a300' };
const KING_MARK = { win: () => glyph('crown'), mate: () => '#', resign: () => glyph('flag'), time: () => glyph('clock'), draw: () => '½' };
const PIECE_NAMES = ['', 'Tốt', 'Mã', 'Tượng', 'Xe', 'Hậu', 'Vua'];

// tap(sq): bấm vào một ô, trả về true nếu cú bấm đã được dùng để đi quân.
// liftable(sq): mã quân nhấc được ở ô đó, 0 nếu không. drop(from, to): thả quân, trả về true nếu đi được; to = -1 khi thả ra ngoài.
// press(sq, e): chặn cú bấm trước mọi việc khác, trả về true nếu đã xử lý.
export function createBoardView({ state, render, press, tap, liftable, drop, promote }) {
  const board = $('board');
  let drag = null;          // { from, pointerId, ghost, onDrop, hover }
  let markFrom = -1;        // ô bắt đầu khi giữ chuột phải
  let shownMoves = [], slides = [], skipAnimation = false;

  // Tọa độ (cột, hàng) trên màn hình.
  const screen = (sq) => (state.flipped ? [7 - (sq & 7), sq >> 4] : [sq & 7, 7 - (sq >> 4)]);

  function squareAt(x, y) {
    const box = board.getBoundingClientRect();
    const col = Math.floor(((x - box.left) / box.width) * 8), row = Math.floor(((y - box.top) / box.height) * 8);
    if (col < 0 || col > 7 || row < 0 || row > 7) return -1;
    return state.flipped ? row * 16 + 7 - col : (7 - row) * 16 + col;
  }

  // ---------- Kéo thả ----------

  function follow(e) {
    drag.ghost.style.left = `${e.clientX}px`;
    drag.ghost.style.top = `${e.clientY}px`;
    const sq = squareAt(e.clientX, e.clientY);
    if (sq === drag.hover) return;
    drag.hover = sq;
    board.querySelector('.hover')?.classList.remove('hover');
    if (sq >= 0) { const [x, y] = screen(sq); board.children[y * 8 + x]?.classList.add('hover'); }
  }

  // Quân bay theo con trỏ là một bản riêng, nên bàn cờ vẽ lại giữa chừng cũng không làm đứt thao tác kéo.
  // onDrop(to): ô thả, -1 nếu thả ra ngoài bàn.
  function lift(piece, e, from, onDrop) {
    const ghost = pieceImg(piece >> 3 ? 'b' : 'w', piece & 7, 'drag-piece');
    ghost.style.width = ghost.style.height = `${board.getBoundingClientRect().width / 8}px`;
    document.body.append(ghost);
    drag = { from, pointerId: e.pointerId, ghost, onDrop, hover: from };
    follow(e);
  }
  function endDrag() {
    drag.ghost.remove();
    drag = null;
  }

  board.addEventListener('pointerdown', (e) => {
    const sq = squareAt(e.clientX, e.clientY);
    if (sq >= 0 && press(sq, e)) { e.preventDefault(); return; }
    if (e.button === 2) markFrom = sq;
    if (e.button !== 0 || drag || sq < 0) return;
    e.preventDefault();
    state.marks.clear();
    state.premove = null;
    if (state.promo) { state.promo = null; render(); return; }
    const was = state.selected;
    if (was !== null && was !== sq && tap(sq)) return;
    const piece = liftable(sq);
    state.selected = piece ? sq : null;
    if (piece) {
      lift(piece, e, sq, (to) => {
        skipAnimation = true; // quân đã được kéo tới nơi
        if (to !== sq && drop(sq, to)) return;
        skipAnimation = false;
        // Bấm lần nữa vào quân đang chọn thì bỏ chọn; thả hụt thì quân về chỗ cũ, vẫn đang chọn.
        if (to === sq && was === sq) state.selected = null;
        render();
      });
    }
    render();
  });
  $('board-wrap').addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('pointermove', (e) => { if (e.pointerId === drag?.pointerId) follow(e); });
  window.addEventListener('pointerup', (e) => {
    if (e.button === 2 && markFrom >= 0) {
      const sq = squareAt(e.clientX, e.clientY);
      if (sq >= 0) {
        const key = markFrom === sq ? nameOf(sq) : nameOf(markFrom) + nameOf(sq);
        if (!state.marks.delete(key)) state.marks.add(key);
        render();
      }
      markFrom = -1;
      return;
    }
    if (e.pointerId !== drag?.pointerId) return;
    const { onDrop } = drag;
    endDrag();
    onDrop(squareAt(e.clientX, e.clientY));
  });
  window.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== drag?.pointerId) return;
    endDrag();
    render();
  });

  // ---------- Hiệu ứng trượt quân ----------

  // So dãy nước với lần vẽ trước để biết vừa đi hay vừa lùi. Trả về true nếu thế cờ đã đổi.
  function track(moves) {
    const same = (n) => moves.slice(0, n).every((u, i) => u === shownMoves[i]);
    const forward = moves.length === shownMoves.length + 1 && same(shownMoves.length);
    const back = moves.length === shownMoves.length - 1 && same(moves.length);
    const changed = moves.length !== shownMoves.length || !same(moves.length);
    if (changed) {
      state.marks.clear();
      slides = [];
      const uci = forward ? moves.at(-1) : back ? shownMoves.at(-1) : null;
      if (uci && !skipAnimation) {
        const [a, b] = [squareOf(uci.slice(0, 2)), squareOf(uci.slice(2, 4))];
        slides.push({ from: back ? b : a, to: back ? a : b, start: performance.now() });
      }
      skipAnimation = false;
      shownMoves = moves;
    }
    slides = slides.filter((s) => performance.now() - s.start < SLIDE_MS);
    return changed;
  }

  // Bàn cờ được vẽ lại liên tục nên hiệu ứng phải chạy tiếp từ đúng thời điểm đang dở.
  function animate(img, cell, sq) {
    const slide = slides.find((s) => s.to === sq);
    if (!slide) return;
    const [x1, y1] = screen(slide.from), [x2, y2] = screen(sq);
    cell.classList.add('moving');
    img.animate([{ transform: `translate(${(x1 - x2) * 100}%, ${(y1 - y2) * 100}%)` }, { transform: 'none' }], { duration: SLIDE_MS, easing: 'ease-out' })
      .currentTime = performance.now() - slide.start;
  }

  // ---------- Vẽ ----------

  // view: { sq, lastMove, kind, targets, checked, squares, arrows: [[uci, màu]], kings: { w, b } }
  // kind: loại của nước vừa đi. kings: dấu kết quả đặt lên vua mỗi bên, xem KING_MARK.
  function draw({ sq: men, lastMove, kind, targets = new Set(), checked = -1, squares = [], arrows = [], kings = null }) {
    const from = lastMove ? squareOf(lastMove.slice(0, 2)) : -1, to = lastMove ? squareOf(lastMove.slice(2, 4)) : -1;
    const lifted = drag?.from ?? state.promo?.from;
    const cells = [];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const f = state.flipped ? 7 - x : x, r = state.flipped ? y : 7 - y, sq = r * 16 + f, name = nameOf(sq), p = men[sq];
        const cell = el('div', { className: `sq ${(f + r) % 2 ? 'light' : 'dark'}` });
        const mark = (on, cls) => { if (on) cell.classList.add(cls); };
        if (sq === from || sq === to) cell.classList.add('last', ...(kind ? [`k-${kind}`] : []));
        mark(sq === state.selected, 'selected');
        mark(prefs.dots && targets.has(sq), 'target');
        mark(sq === checked, 'check');
        mark(state.marks.has(name), 'marked');
        mark(squares.includes(name), 'lesson-mark');
        mark(state.premove && (sq === state.premove.from || sq === state.premove.to), 'premove');
        mark(drag && sq === drag.hover, 'hover');
        if (p) {
          cell.classList.add('occupied');
          const img = pieceImg(p >> 3 ? 'b' : 'w', p & 7, lifted === sq ? 'piece lifted' : 'piece');
          cell.append(img);
          animate(img, cell, sq);
        }
        if (prefs.coords && x === 0) cell.append(el('span', { className: 'coord rank', textContent: r + 1 }));
        if (prefs.coords && y === 7) cell.append(el('span', { className: 'coord file', textContent: 'abcdefgh'[f] }));
        if (sq === to && kind) cell.append(icon(kind, 'badge'));
        const end = kings && (p & 7) === 6 && kings[p >> 3 ? 'b' : 'w'];
        if (end) cell.append(el('span', { className: `badge king-${end}` }, KING_MARK[end]()));
        cells.push(cell);
      }
    }
    board.replaceChildren(...cells);
    const drawn = [...state.marks].filter((m) => m.length === 4).map((m) => [m, COLORS.user]);
    $('arrows').replaceChildren(...[...arrows, ...drawn].map(([uci, color]) => arrow(uci, COLORS[color] ?? color)));
  }

  // Mũi tên; nước mã thì gấp khúc cho dễ nhìn.
  function arrow(uci, color) {
    const [x1, y1] = screen(squareOf(uci.slice(0, 2))).map((v) => v + 0.5), [x2, y2] = screen(squareOf(uci.slice(2, 4))).map((v) => v + 0.5);
    const dx = x2 - x1, dy = y2 - y1;
    const bend = Math.abs(dx * dy) === 2 ? (Math.abs(dx) > Math.abs(dy) ? [x2, y1] : [x1, y2]) : [x1, y1];
    const last = Math.hypot(x2 - bend[0], y2 - bend[1]), ux = (x2 - bend[0]) / last, uy = (y2 - bend[1]) / last;
    const first = Math.hypot(bend[0] - x1, bend[1] - y1);
    const sx = first ? (bend[0] - x1) / first : ux, sy = first ? (bend[1] - y1) / first : uy;
    const bx = x2 - ux * 0.38, by = y2 - uy * 0.38, h = 0.25;
    return svg('g', { opacity: 0.82, fill: color, stroke: color },
      svg('path', { d: `M${x1 + sx * 0.22},${y1 + sy * 0.22} L${bend.join()} L${bx},${by}`.replace(first ? '' : ` L${bend.join()}`, ''), fill: 'none', 'stroke-width': 0.19 }),
      svg('path', { d: `M${x2 - ux * 0.02},${y2 - uy * 0.02} L${bx - uy * h},${by + ux * h} L${bx + uy * h},${by - ux * h} Z`, stroke: 'none' }));
  }

  // Bảng chọn quân phong cấp, xếp dọc từ ô phong cấp vào giữa bàn.
  function drawPromo(side) {
    const box = $('promo');
    box.hidden = !state.promo;
    if (!state.promo) return;
    const { from, to } = state.promo, [x, y] = screen(to);
    const choices = [5, 2, 4, 3].map((type) => {
      const choice = el('button', { type: 'button', title: PIECE_NAMES[type] }, pieceImg(side ? 'b' : 'w', type));
      // Bảng hiện ra ngay dưới ngón tay: chỉ nhận cú bấm bắt đầu trên chính nút này (hoặc từ bàn phím).
      let pressed = false;
      choice.onpointerdown = () => { pressed = true; };
      choice.onclick = (e) => { if (pressed || !e.detail) promote(from, to, LETTERS[type].toLowerCase()); };
      return choice;
    });
    if (y) choices.reverse();
    box.style.left = `${x * 12.5}%`;
    box.style.top = y ? '50%' : '0';
    box.replaceChildren(...choices);
  }

  return { draw, drawPromo, track, lift, dragging: () => !!drag, label: (kind) => CLASSES[kind]?.label };
}
