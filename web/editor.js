// Xếp thế cờ: đặt quân bằng cách kéo hoặc chọn quân rồi bấm vào ô, sau đó phân tích hoặc đấu tiếp với máy.
import { Position, START_FEN } from '../src/board.js';
import { cleanFen } from '../src/fen.js';
import { $, button, copyText, el, pieceImg } from './ui.js';

const EMPTY = '4k3/8/8/8/8/8/8/4K3 w - - 0 1';
const RIGHTS = [['K', 'Trắng O-O'], ['Q', 'Trắng O-O-O'], ['k', 'Đen O-O'], ['q', 'Đen O-O-O']];
const LETTER = ' PNBRQK';

export function createEditor({ state, view, render, analyze, playFrom }) {
  let men = new Int8Array(128), side = 'w', rights = '', brush = null; // brush: mã quân, 0 = xóa, null = kéo quân
  const box = $('editor');

  function load(fen) {
    const [, turn, castling] = fen.split(' ');
    men = new Position(fen).sq.slice();
    side = turn;
    rights = castling.replace('-', '');
  }

  function placement() {
    const rows = [];
    for (let r = 7; r >= 0; r--) {
      let row = '', gap = 0;
      for (let f = 0; f < 8; f++) {
        const p = men[r * 16 + f];
        if (!p) { gap++; continue; }
        row += (gap || '') + (p >> 3 ? LETTER[p & 7].toLowerCase() : LETTER[p & 7]);
        gap = 0;
      }
      rows.push(row + (gap || ''));
    }
    return rows.join('/');
  }
  const fen = () => `${placement()} ${side} ${rights || '-'} - 0 1`;
  const check = () => { try { return { fen: cleanFen(fen()), error: '' }; } catch (e) { return { fen: null, error: e.message }; } };
  const change = (action) => () => { action(); render(); };

  function palette(color) {
    return [6, 5, 4, 3, 2, 1].map((type) => {
      const piece = type | (color << 3), node = button('', () => {}, brush === piece ? 'active' : '');
      node.append(pieceImg(color ? 'b' : 'w', type));
      node.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const again = brush === piece;
        // Kéo thẳng ra bàn, hoặc chỉ bấm để cầm quân đó rồi bấm vào từng ô.
        view.lift(piece, e, -1, (to) => {
          if (to >= 0) men[to] = piece; else brush = again ? null : piece;
          render();
        });
      });
      return node;
    });
  }

  function draw() {
    const { error } = check(), input = el('input', { value: fen(), ariaLabel: 'FEN', spellcheck: false });
    input.onchange = () => { try { load(cleanFen(input.value)); } catch (e) { $('editor-error').textContent = e.message; return; } render(); };
    const turn = (value, text) => button(text, change(() => { side = value; }), side === value ? 'active' : '');
    box.replaceChildren(
      el('p', { className: 'muted', textContent: brush === null ? 'Kéo quân vào bàn, hoặc chọn quân rồi bấm vào ô.' : brush ? 'Bấm vào các ô để đặt quân này. Bấm lại vào quân để thôi.' : 'Bấm vào quân trên bàn để xóa.' }),
      el('div', { className: 'palette' }, ...palette(0), ...palette(1)),
      el('div', { className: 'segments' }, button('Di chuyển', change(() => { brush = null; }), brush === null ? 'active' : '', 'hand'), button('Xóa quân', change(() => { brush = 0; }), brush === 0 ? 'active' : '', 'trash')),
      el('div', { className: 'actions' }, button('Thế ban đầu', change(() => load(START_FEN)), '', 'undo'), button('Xóa hết', change(() => load(EMPTY)), '', 'close')),
      el('div', { className: 'row' }, el('h3', { textContent: 'Lượt đi' }), el('div', { className: 'segments' }, turn('w', 'Trắng'), turn('b', 'Đen'))),
      el('h3', { textContent: 'Còn quyền nhập thành' }),
      el('div', { className: 'checks' }, ...RIGHTS.map(([c, text]) => el('label', {},
        el('input', { type: 'checkbox', checked: rights.includes(c), onchange: change(() => { rights = rights.includes(c) ? rights.replace(c, '') : [...'KQkq'].filter((x) => rights.includes(x) || x === c).join(''); }) }), text))),
      el('div', { className: 'row' }, el('h3', { textContent: 'FEN' }), input, button('Chép', () => copyText(fen(), 'Đã chép FEN.'), '', 'copy')),
      el('div', { className: 'start-bar' }, el('p', { id: 'editor-error', className: 'error', textContent: error }), el('div', { className: 'actions' }, Object.assign(button('Đấu với máy', () => playFrom(check().fen), '', 'sword'), { disabled: !!error }), Object.assign(button('Phân tích', () => analyze(check().fen), 'primary', 'search'), { disabled: !!error }))));
  }

  load(START_FEN);
  return {
    draw, load,
    men: () => men,
    // Bấm vào một ô; trả về true nếu cú bấm đã được dùng.
    press(sq, e) {
      if (e.button === 2) { men[sq] = 0; render(); return true; }
      if (brush === null || e.button) return false;
      men[sq] = men[sq] === brush ? 0 : brush;
      render();
      return true;
    },
    // to = -1: kéo ra ngoài bàn thì bỏ quân.
    drop(from, to) {
      if (to >= 0) men[to] = men[from];
      men[from] = 0;
      state.selected = null;
      render();
      return true;
    },
  };
}
