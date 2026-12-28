// Danh sách nước đi: ký hiệu có hình quân, dấu đánh giá, thời gian mỗi nước, nhánh đi thử và kết quả ván.
import { uciLineToSan } from '../src/pgn.js';
import { outcomeOf } from '../src/game.js';
import { $, LETTERS, el, icon, pieceImg } from './ui.js';
import { isMarked } from './review-view.js';

const seconds = (clock) => clock.split(':').reduce((total, part) => total * 60 + Number(part), 0);

// Số giây mỗi nước, tính từ đồng hồ ghi trong ván; null nếu ván không có đồng hồ.
export function timesOf({ headers, moves }) {
  const [base, inc = 0] = (headers.TimeControl ?? '').split('+').map(Number);
  if (!moves.some((m) => m.clock)) return null;
  return moves.map((m, k) => {
    const before = k >= 2 ? moves[k - 2].clock && seconds(moves[k - 2].clock) : base;
    return m.clock && before ? Math.max(0, before - seconds(m.clock) + inc) : null;
  });
}
const shortTime = (s) => (s === null ? '' : s < 60 ? `${s.toFixed(1)}s` : `${Math.floor(s / 60)}p${String(Math.round(s % 60)).padStart(2, '0')}`);

// Ký hiệu nước đi, thay chữ cái bằng hình quân.
export function sanNodes(san, color) {
  const type = LETTERS.indexOf(san[0]);
  return type > 1 ? [pieceImg(color, type), san.slice(1)] : [san];
}

export function winnerText({ game }, end) {
  const { White = 'Trắng', Black = 'Đen' } = game.headers;
  return `${end.winner ? `${end.winner === 'w' ? White : Black} thắng` : 'Hòa'}${end.reason ? ` · ${end.reason}` : ''}`;
}

export function createMovesView({ state, go, moverOf, trimBranch }) {
  return function drawMoves() {
    const list = $('moves'), moves = state.game?.moves ?? [], end = state.game && outcomeOf(state.game);
    const [, side, , , , full] = (state.game?.startFen ?? '- w - - 0 1').split(' ');
    const offset = side === 'b' ? 1 : 0, times = moves.length ? timesOf(state.game) : null;
    // Đang đấu mà tắt coach thì không hiện dấu đánh giá.
    const rows = [];
    let row = null;
    moves.forEach((move, k) => {
      const slot = k + offset;
      if (slot % 2 === 0 || k === 0) {
        row = el('li', {}, el('span', { className: 'number', textContent: `${(Number(full) || 1) + Math.floor(slot / 2)}.` }), slot % 2 ? el('span', { className: 'dots', textContent: '…' }) : null);
        rows.push(row);
      }
      const kind = state.judged[k]?.kind, item = el('button', { type: 'button' });
      if (kind && isMarked(kind)) { item.classList.add(`k-${kind}`); item.append(icon(kind)); }
      item.append(...sanNodes(move.san, moverOf(k)));
      if (k === state.ply - 1 && !state.branch.length) item.classList.add('active');
      item.onclick = () => go(k + 1);
      row.append(item);
      if (times && (slot % 2 || k === moves.length - 1)) {
        const pair = slot % 2 ? [times[k - 1] ?? null, times[k]] : [times[k], null];
        row.append(el('small', { className: 'times' }, ...pair.map((t) => el('i', { textContent: shortTime(t) }))));
      }
      if (state.branch.length && k === state.ply - 1) rows.push(branchRow());
    });
    if (state.branch.length && !state.ply) rows.unshift(branchRow());
    if (end) rows.push(el('li', { className: 'outcome' }, el('b', { textContent: end.score }), winnerText(state, end)));
    if (!rows.length) rows.push(el('li', { className: 'empty', textContent: 'Chưa có nước nào.' }));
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
      if (list.scrollWidth > list.clientWidth) list.scrollLeft += a.left - box.left - box.width / 2;
    } else if (!state.ply) list.scrollTop = list.scrollLeft = 0;
  };

  // Nhánh đang đi thử, nằm ngay dưới nước mà nó rẽ ra.
  function branchRow() {
    const base = state.ply ? state.game.moves[state.ply - 1].fen : state.game?.startFen;
    const color = base.split(' ')[1];
    return el('li', { className: 'variation' }, ...uciLineToSan(base, state.branch).map((san, i) => {
      const item = el('button', { type: 'button', className: i === state.branch.length - 1 ? 'active' : '' }, ...sanNodes(san, (i % 2 === 0) === (color === 'w') ? 'w' : 'b'));
      item.onclick = () => trimBranch(i + 1);
      return item;
    }));
  }
}
