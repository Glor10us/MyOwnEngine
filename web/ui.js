// Công cụ vẽ giao diện dùng chung: tạo phần tử, biểu tượng, quân cờ, bàn cờ nhỏ, hộp thoại, thông báo.
import { CLASSES } from '../src/analysis.js';
import { Position } from '../src/board.js';
import { art } from './art.js';
import { ICONS } from './icons.js';
import { prefs } from './prefs.js';

export const $ = (id) => document.getElementById(id);
export const SVG = 'http://www.w3.org/2000/svg';
export const LETTERS = ' PNBRQK';

export function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

export function svg(tag, attrs, ...children) {
  const node = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  node.append(...children);
  return node;
}
const shape = (d, size) => svg('svg', { viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' }, svg('path', { d }));
// Biểu tượng một màu trên các nút, xem icons.js.
export const glyph = (name) => shape(ICONS[name], 256);

// Dòng chữ ngắn xen biểu tượng: mỗi phần là chữ, hoặc [biểu tượng, chữ, lớp].
export const inline = (parts) => [parts].flat().filter((part) => part || part === 0).map((part) => (Array.isArray(part)
  ? el('span', { className: `with-glyph ${part[2] ?? ''}` }, glyph(part[0]), part[1]) : part));

// Nút chữ, có thể kèm biểu tượng phía trước.
export function button(text, onclick, className = '', glyphName = '') {
  const node = el('button', { type: 'button', className, onclick }, glyphName && glyph(glyphName), text && el('span', { textContent: text }));
  if (glyphName) node.dataset.glyph = glyphName;
  return node;
}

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
  node.append(SHAPES[kind] ? shape(SHAPES[kind], 24) : CLASSES[kind].mark);
  return node;
};

// ---------- Quân cờ ----------
const SETS = { nga: ['nga/', 'webp'], go: ['go/', 'webp'], classic: ['', 'svg'] };
export function pieceSrc(name, set = prefs.pieces) {
  const [dir, type] = SETS[set] ?? SETS.nga;
  return `web/pieces/${dir}${name}.${type}`;
}
export const pieceImg = (color, type, className = '') =>
  el('img', { src: pieceSrc(color + LETTERS[type]), className, alt: LETTERS[type], draggable: false, decoding: 'sync' });
export const allPieces = () => ['w', 'b'].flatMap((c) => [...'PNBRQK'].map((n) => pieceSrc(c + n)));

// Bàn cờ nhỏ chỉ để xem. Ô tối là một hình SVG để mép ô luôn sắc nét ở mọi cỡ.
const DARK_SQUARES = Array.from({ length: 32 }, (_, i) => `M${(i * 2) % 8 + ((i >> 2) % 2 ? 0 : 1)} ${i >> 2}h1v1h-1z`).join('');
// fen rỗng: bàn trống, để giữ chỗ trong lúc chờ.
export function miniBoard(fen, flipped = false) {
  const sq = fen ? new Position(fen).sq : [], men = [svg('svg', { viewBox: '0 0 8 8', 'shape-rendering': 'crispEdges' }, svg('path', { d: DARK_SQUARES }))];
  for (let at = 0; at < 128; at++) {
    if (at & 0x88 || !sq[at]) continue;
    const f = at & 7, r = at >> 4, img = pieceImg(sq[at] >> 3 ? 'b' : 'w', sq[at] & 7);
    img.style.gridArea = `${flipped ? r + 1 : 8 - r} / ${flipped ? 8 - f : f + 1}`;
    men.push(img);
  }
  return el('div', { className: 'mini-board', ariaHidden: 'true' }, ...men);
}

// Ngày viết gọn: hôm nay, hôm qua, 25/12, thêm năm nếu không phải năm nay.
export function dayText(date) {
  const d = new Date(date), now = new Date(), start = (t) => new Date(t.getFullYear(), t.getMonth(), t.getDate()), ago = Math.round((start(now) - start(d)) / 86400000);
  return ago === 0 ? 'hôm\u00a0nay' : ago === 1 ? 'hôm\u00a0qua' : `${d.getDate()}/${d.getMonth() + 1}${d.getFullYear() === now.getFullYear() ? '' : `/${d.getFullYear()}`}`;
}

// Một dòng trong danh sách ván. result: 'win' | 'loss' | 'draw' | '' (không rõ bên nào là bạn). note: xem inline. face: hình đối thủ, nếu có.
const RESULTS = { win: ['+', 'Thắng'], loss: ['−', 'Thua'], draw: ['=', 'Hòa'] };
export const gameRow = ({ result, mark = '', title, note, right, tone = '', open, face, color }) => el('button', { type: 'button', className: 'game-row', onclick: open },
  face, el('i', { className: result, textContent: RESULTS[result]?.[0] ?? mark, title: RESULTS[result]?.[1] ?? '' }),
  el('span', {}, el('b', {}, color && el('u', { className: `dot ${color}`, title: color === 'w' ? 'Bạn cầm Trắng' : 'Bạn cầm Đen' }), title), el('small', {}, ...inline(note))),
  right ? el('em', { className: tone, textContent: right }) : el('em', { className: 'go' }, el('span', { textContent: 'Phân tích' }), glyph('next')));

// Khối trống: hình lớn, một câu và nút nên bấm.
export const emptyState = (picture, title, text, ...actions) => el('div', { className: 'empty-state' }, picture,
  el('div', {}, el('b', { textContent: title }), text && el('p', { textContent: text }), actions.length > 0 && el('div', { className: 'actions' }, ...actions)));

// ---------- Thông báo ngắn ----------
let toastTimer = null;
export function toast(text, isError = false) {
  const node = $('toast');
  node.replaceChildren(glyph(isError ? 'warning' : 'check'), el('span', { textContent: text }));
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
// picture: tên hình ở đầu hộp thoại, xem art.js. Trả về Promise, xong khi hộp thoại đóng; giá trị là giá trị đưa vào close(value).
export function openDialog(title, build, className = '', picture = '') {
  return new Promise((resolve) => {
    const dialog = el('dialog', { className, tabIndex: -1 });
    // Báo xong ngay khi bấm, không đợi sự kiện close: trình duyệt có thể hoãn sự kiện đó.
    const finish = (v) => { dialog.remove(); resolve(v); };
    const close = (v) => { dialog.close(); finish(v); };
    const x = button('', () => close(), 'ghost close', 'close');
    x.ariaLabel = 'Đóng';
    dialog.append(el('div', { className: 'dialog-head' }, picture && art(picture), el('h2', { textContent: title }), x), el('div', { className: 'dialog-body' }, ...[build(close)].flat()));
    // Bấm ra ngoài thì đóng.
    dialog.addEventListener('pointerdown', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => finish()); // phím Esc
    document.body.append(dialog);
    dialog.showModal();
    dialog.focus(); // đừng để viền sáng nằm sẵn ở nút Đóng
  });
}

export const confirmDialog = (title, text, yes = 'Đồng ý', no = 'Không') => openDialog(title, (close) => [
  el('p', { textContent: text }),
  el('div', { className: 'actions' }, button(no, () => close(false)), button(yes, () => close(true), 'primary')),
], 'narrow', 'owl-think').then(Boolean);
