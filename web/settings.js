// Hộp cài đặt. Đổi tới đâu có hiệu lực tới đó.
import { BOARDS, PIECES, THEMES, prefs, setPref } from './prefs.js';
import { engines } from './engines.js';
import { playSound } from './sound.js';
import { button, el, glyph, openDialog, pieceSrc } from './ui.js';

const toggle = (key, text, note) => el('label', { className: 'setting' },
  el('span', {}, text, note && el('small', { textContent: note })),
  el('input', { type: 'checkbox', className: 'switch', checked: prefs[key], onchange: (e) => setPref(key, e.target.checked) }));

function choice(key, text, options, note) {
  const row = el('div', { className: 'segments' });
  const draw = () => row.replaceChildren(...options.map(([value, label, disabled]) => Object.assign(
    button(label, () => { setPref(key, value); draw(); }, prefs[key] === value ? 'active' : ''), { disabled: !!disabled })));
  draw();
  return el('div', { className: 'setting column' }, el('span', {}, text, note && el('small', { textContent: note })), row);
}

// Chọn bằng hình: mỗi lựa chọn là một ô có hình minh họa. picture(giá trị): phần tử vẽ trong ô.
function pictures(key, text, options, picture, className) {
  const row = el('div', { className: `picture-choice ${className}` });
  const draw = () => row.replaceChildren(...options.map(([value, label]) => el('button', { type: 'button', className: prefs[key] === value ? 'active' : '', ariaPressed: String(prefs[key] === value), onclick: () => { setPref(key, value); draw(); } },
    picture(value), el('span', { textContent: label }))));
  draw();
  return el('div', { className: 'setting column' }, el('span', { textContent: text }), row);
}
const themePicture = (value) => el('i', { className: `theme-sample ${value}` }, el('u'), el('u'), el('u'));
const piecePicture = (value) => el('i', { className: 'piece-sample' }, ...['wN', 'bQ'].map((name) => el('img', { src: pieceSrc(name, value), alt: '' })));

function boards() {
  const row = el('div', { className: 'swatches' });
  const draw = () => row.replaceChildren(...BOARDS.map(([id, name]) => {
    const swatch = button('', () => { setPref('board', id); draw(); }, prefs.board === id ? 'active' : '');
    swatch.title = swatch.ariaLabel = name;
    swatch.dataset.board = id;
    return swatch;
  }));
  draw();
  return el('div', { className: 'setting column' }, el('span', { textContent: 'Màu bàn cờ' }), row);
}

const volume = () => el('label', { className: 'setting' }, 'Âm lượng',
  el('input', { type: 'range', min: 0, max: 1, step: 0.1, value: prefs.volume, onchange: (e) => { setPref('volume', Number(e.target.value)); playSound('move'); } }));

const group = (mark, title, ...rows) => el('section', {}, el('h3', {}, glyph(mark), title), ...rows);
const link = (href, text) => el('a', { href, textContent: text, target: '_blank', rel: 'noopener' });

export const openSettings = () => openDialog('Cài đặt', () => el('div', { className: 'settings' },
  group('sun', 'Giao diện', pictures('theme', 'Nền', THEMES, themePicture, 'themes')),
  group('palette', 'Bàn cờ', boards(), pictures('pieces', 'Bộ quân', PIECES, piecePicture, 'sets'),
    toggle('coords', 'Hiện tọa độ a–h, 1–8'), toggle('dots', 'Hiện các ô đi được'), toggle('autoQueen', 'Tự phong hậu', 'Không hỏi khi tốt tới hàng cuối'), toggle('autoFlip', 'Tự lật bàn', 'Khi hai người chơi cùng máy')),
  group('sound', 'Âm thanh', toggle('sound', 'Bật âm thanh'), volume()),
  group('sword', 'Khi đấu với máy', toggle('coach', 'Huấn luyện viên', 'Chấm và giải thích từng nước ngay trong ván'), toggle('chat', 'Đối thủ trò chuyện'),
    toggle('tactics', 'Hiện đòn chiến thuật', 'Xanh: bạn có đòn. Đỏ: cần đề phòng. Phím tắt T')),
  group('chart', 'Phân tích', choice('engine', 'Engine', [['stockfish', engines.stockfish ? 'Stockfish' : 'Stockfish (chưa có)', !engines.stockfish], ['builtin', 'MyOwnEngine']]),
    choice('speed', 'Độ kỹ khi xem lại ván', [['fast', 'Nhanh'], ['smart', 'Thông minh'], ['deep', 'Sâu']], 'Thông minh: lướt cả ván, rồi tính kỹ chỗ quan trọng'),
    toggle('bestArrow', 'Mũi tên nước tốt nhất'), toggle('lines', 'Hiện các biến của máy')),
  group('heart', 'Giới thiệu',
    el('p', { className: 'muted' }, 'MyOwnEngine là phần mềm miễn phí, ', link('https://github.com/Glor10us/MyOwnEngine', 'mã nguồn trên GitHub'), '. Không liên kết với Chess.com hay Lichess.'),
    el('p', { className: 'muted' }, 'Dùng ', link('https://github.com/nmrugg/stockfish.js', 'Stockfish'), ' (GPLv3); câu đố và tên khai cuộc từ ', link('https://database.lichess.org', 'kho dữ liệu mở của Lichess'),
      ' (CC0); bộ quân cổ điển của Colin M.L. Burnett (', link('https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 3.0'), '); phông chữ Nunito và biểu tượng Phosphor (', link('web/fonts/LICENSES.txt', 'giấy phép'), '). Tranh, nhân vật và quân cờ 3D do dự án tự dựng.'))), 'wide');
