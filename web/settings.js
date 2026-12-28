// Hộp cài đặt. Đổi tới đâu có hiệu lực tới đó.
import { BOARDS, prefs, setPref } from './prefs.js';
import { engines } from './engines.js';
import { playSound } from './sound.js';
import { button, el, openDialog } from './ui.js';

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

const link = (href, text) => el('a', { href, textContent: text, target: '_blank', rel: 'noopener' });

export const openSettings = () => openDialog('Cài đặt', () => el('div', { className: 'settings' },
  el('h3', { textContent: 'Bàn cờ' }), boards(),
  choice('pieces', 'Bộ quân', [['tcns', 'TCNS'], ['classic', 'Cổ điển']]),
  toggle('coords', 'Hiện tọa độ a–h, 1–8'), toggle('dots', 'Hiện các ô đi được'), toggle('autoQueen', 'Tự phong hậu', 'Không hỏi khi tốt tới hàng cuối'),
  toggle('autoFlip', 'Tự lật bàn', 'Khi hai người chơi cùng máy'),
  el('h3', { textContent: 'Âm thanh' }), toggle('sound', 'Bật âm thanh'), volume(),
  el('h3', { textContent: 'Khi đấu với máy' }),
  toggle('coach', 'Huấn luyện viên', 'Chấm và giải thích từng nước ngay trong ván'), toggle('chat', 'Đối thủ trò chuyện'),
  toggle('tactics', 'Hiện đòn chiến thuật', 'Xanh: bạn có đòn. Đỏ: cần đề phòng. Phím tắt T'),
  el('h3', { textContent: 'Phân tích' }),
  choice('engine', 'Engine', [['stockfish', engines.stockfish ? 'Stockfish' : 'Stockfish (chưa có)', !engines.stockfish], ['builtin', 'TCNS (tự viết)']]),
  choice('speed', 'Độ kỹ khi xem lại ván', [['fast', 'Nhanh'], ['smart', 'Thông minh'], ['deep', 'Sâu']], 'Thông minh: lướt cả ván, rồi tính kỹ chỗ quan trọng'),
  toggle('bestArrow', 'Mũi tên nước tốt nhất'), toggle('lines', 'Hiện các biến của máy'),
  el('h3', { textContent: 'Giới thiệu' }),
  el('p', { className: 'muted' }, 'MyOwnEngine là phần mềm miễn phí, ', link('https://github.com/Glor10us/MyOwnEngine', 'mã nguồn trên GitHub'), '. Không liên kết với Chess.com hay Lichess.'),
  el('p', { className: 'muted' }, 'Dùng ', link('https://github.com/nmrugg/stockfish.js', 'Stockfish'), ' (GPLv3); câu đố và tên khai cuộc từ ', link('https://database.lichess.org', 'kho dữ liệu mở của Lichess'),
    ' (CC0); bộ quân cổ điển của Colin M.L. Burnett (', link('https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 3.0'), ').')), 'wide');
