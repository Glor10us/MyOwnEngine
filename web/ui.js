// Công cụ vẽ giao diện dùng chung: tạo phần tử, biểu tượng, quân cờ, bàn cờ nhỏ, hộp thoại, thông báo.
import { CLASSES } from '../src/analysis.js';
import { Position } from '../src/board.js';
import { prefs } from './prefs.js';

export const $ = (id) => document.getElementById(id);
export const SVG = 'http://www.w3.org/2000/svg';
export const LETTERS = ' PNBRQK';

export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}
export const button = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, className, onclick });

export function svg(tag, attrs, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}
const glyph = (d) => svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, svg('path', { d }));

// ---------- Biểu tượng loại nước đi ----------
const SHAPES = {
  best: 'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6-5.300-2.900L6.700 20l1.100-6L3.400 9.800l6-.8z',
  excellent: 'M3.500 11h3.700v9H3.500zM8.700 19.200V11l4-7.700c1.600 0 2.500 1.300 2.200 2.900L14.300 9.300h4.900c1.200 0 2 1.100 1.700 2.200l-1.800 6.800c-.3 1-1.200 1.700-2.200 1.700h-6.200c-.8 0-1.400-.3-2-.8z',
  good: 'M9.600 17.700l-5.500-5.500 2.100-2.100 3.400 3.400 8.200-8.200 2.100 2.100z',
  book: 'M3 5.500c2.900-1.300 5.700-1.100 8.200.6v13c-2.500-1.600-5.300-1.800-8.200-.6zM21 5.500c-2.900-1.300-5.700-1.100-8.200.6v13c2.500-1.600 5.300-1.800 8.200-.6z',
  miss: 'M6.700 4.600L12 9.900l5.300-5.300 2.100 2.100L14.100 12l5.300 5.300-2.100 2.100L12 14.100l-5.300 5.300-2.100-2.100L9.900 12 4.600 6.700z',
  forced: 'M4 10.300h9.500L10 6.800l2.100-2.100 7.200 7.300-7.200 7.300L10 17.200l3.500-3.500H4z',
};
export const icon = (kind, className = 'icon') => {
  const node = el('span', { className: `${className} k-${kind}`, title: CLASSES[kind].label });
  node.append(SHAPES[kind] ? glyph(SHAPES[kind]) : CLASSES[kind].mark);
  return node;
};

// ---------- Quân cờ ----------
export const pieceSrc = (name) => `web/pieces/${prefs.pieces === 'classic' ? '' : 'tcns/'}${name}.svg`;
export const pieceImg = (color, type, className = '') =>
  el('img', { src: pieceSrc(color + LETTERS[type]), className, alt: LETTERS[type], draggable: false });

// Bàn cờ nhỏ chỉ để xem.
export function miniBoard(fen, flipped = false) {
  const { sq } = new Position(fen);
  const cells = [];
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const f = flipped ? 7 - x : x, r = flipped ? y : 7 - y, p = sq[r * 16 + f];
      cells.push(el('div', { className: (f + r) % 2 ? 'light' : 'dark' }, p !== 0 && pieceImg(p >> 3 ? 'b' : 'w', p & 7)));
    }
  }
  return el('div', { className: 'mini-board', ariaHidden: 'true' }, ...cells);
}

// Một dòng trong danh sách ván. result: 'win' | 'loss' | 'draw' | '' (không rõ bên nào là bạn).
const RESULTS = { win: ['+', 'Thắng'], loss: ['−', 'Thua'], draw: ['=', 'Hòa'] };
export const gameRow = ({ result, mark = '', title, note, right, open }) => el('button', { type: 'button', className: 'game-row', onclick: open },
  el('i', { className: result, textContent: RESULTS[result]?.[0] ?? mark, title: RESULTS[result]?.[1] ?? '' }),
  el('span', {}, el('b', { textContent: title }), el('small', { textContent: note })), el('em', { textContent: right }));

export const faceBox = (face, className = '') => el('div', { className: `face-box ${className}`, textContent: face, ariaHidden: 'true' });

// ---------- Thông báo ngắn ----------
let toastTimer = null;
export function toast(text, isError = false) {
  const node = $('toast');
  node.textContent = text;
  node.className = isError ? 'show error' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.className = ''; }, isError ? 5000 : 2600);
}

export async function copyText(text, done = 'Đã chép.') {
  try {
    await navigator.clipboard.writeText(text);
    toast(done);
  } catch {
    toast('Trình duyệt không cho chép. Hãy chọn và chép bằng tay.', true);
  }
}

// ---------- Hộp thoại ----------
// Trả về Promise, xong khi hộp thoại đóng; giá trị là giá trị đưa vào close(value).
export function openDialog(title, build, className = '') {
  return new Promise((resolve) => {
    const dialog = el('dialog', { className });
    // Báo xong ngay khi bấm, không đợi sự kiện close: trình duyệt có thể hoãn sự kiện đó.
    const finish = (v) => { dialog.remove(); resolve(v); };
    const close = (v) => { dialog.close(); finish(v); };
    const x = button('✕', () => close(), 'ghost close');
    x.ariaLabel = 'Đóng';
    dialog.append(el('div', { className: 'dialog-head' }, el('h2', { textContent: title }), x), el('div', { className: 'dialog-body' }, ...[build(close)].flat()));
    // Bấm ra ngoài thì đóng.
    dialog.addEventListener('pointerdown', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => finish()); // phím Esc
    document.body.append(dialog);
    dialog.showModal();
  });
}

export const confirmDialog = (title, text, yes = 'Đồng ý', no = 'Không') => openDialog(title, (close) => [
  el('p', { textContent: text }),
  el('div', { className: 'actions' }, button(no, () => close(false)), button(yes, () => close(true), 'primary')),
], 'narrow').then(Boolean);
