// Trang Chơi: chọn đối thủ, thời gian, bên cầm quân. Ba kiểu: với máy, với bạn qua link, hai người cùng máy.
import { art, faceBox, faceColor } from './art.js';
import { GROUPS, LEVELS, botOf, eloText } from './bots.js';
import { nameField } from './online.js';
import { savedGame } from './play.js';
import { $, button, el, glyph, pieceImg } from './ui.js';

const MODES = [['bot', 'Với máy', 'robot'], ['friend', 'Với bạn', 'users'], ['same', 'Cùng máy', 'monitor']];
// Nhóm thời gian: tên, biểu tượng, các lựa chọn (phút | giây cộng mỗi nước).
const SPEEDS = [
  ['Cờ chớp', 'bolt', [['60+0', '1 phút'], ['60+1', '1 | 1'], ['120+1', '2 | 1']]],
  ['Cờ nhanh', 'flame', [['180+0', '3 phút'], ['180+2', '3 | 2'], ['300+0', '5 phút']]],
  ['Thong thả', 'timer', [['600+0', '10 phút'], ['900+10', '15 | 10'], ['1800+0', '30 phút']]],
];
const FREE = ['', 'Không giới hạn'];
const speedOf = (time) => SPEEDS.find(([, , list]) => list.some(([value]) => value === time));
const timeText = (time) => speedOf(time)?.[2].find(([value]) => value === time)[1] ?? FREE[1];
const START = { bot: 'Bắt đầu chơi', friend: 'Tạo link mời', same: 'Bắt đầu' };

const setup = { mode: 'bot', bot: 'l2', time: '', side: 'w', fen: null };
try { Object.assign(setup, JSON.parse(localStorage.getItem('setup')), { fen: null }); } catch { /* dùng mặc định */ }
if (!botOf(setup.bot)) setup.bot = 'l2';

export const chosenBot = () => (setup.mode === 'bot' ? botOf(setup.bot) : null);
export const setupView = () => ({ fen: setup.fen, flipped: setup.side === 'b' && setup.mode !== 'same' });

// start({ color, level, tc, startFen }), host({ tc, color }), resume(). render(): vẽ lại bàn cờ xem trước.
export function createSetup({ start, host, resume, render }) {
  const form = $('form-play');

  function set(change) {
    Object.assign(setup, change);
    localStorage.setItem('setup', JSON.stringify(setup));
    draw();
    render();
  }

  function submit() {
    const [base, inc] = setup.time.split('+').map(Number), tc = base ? { base, inc } : null;
    const color = setup.side === 'random' ? 'wb'[Math.floor(Math.random() * 2)] : setup.side, { fen } = setup;
    if (setup.mode === 'friend') return host({ tc, color });
    start({ color: setup.mode === 'same' ? 'both' : color, level: setup.mode === 'bot' ? setup.bot : null, tc, ...(fen && { startFen: fen }) });
  }

  function bots() {
    const bot = botOf(setup.bot), card = el('div', { className: 'bot-card' }, faceBox(bot.face, 'giant'),
      el('div', { className: 'speech' }, el('div', {}, el('b', { textContent: bot.name }), el('span', { className: 'elo', textContent: eloText(bot) })), el('p', { textContent: bot.about })));
    card.style.setProperty('--face', faceColor(bot.face));
    return [card, ...GROUPS.map(([name, from, to]) => el('div', { className: 'bot-group' }, el('h3', { textContent: name }), el('div', { className: 'bots' },
      ...LEVELS.slice(from, to).map((l) => el('button', { type: 'button', className: l.id === setup.bot ? 'active' : '', title: `${l.name}, Elo ${eloText(l)}`, ariaPressed: String(l.id === setup.bot), onclick: () => set({ bot: l.id }) },
        faceBox(l.face), el('small', { textContent: eloText(l) }))))))];
  }

  function timePicker() {
    const pick = ([value, text]) => button(text, () => set({ time: value }), setup.time === value ? 'active' : '');
    const picker = el('details', { className: 'picker' },
      el('summary', {}, glyph(speedOf(setup.time)?.[1] ?? 'infinity'), el('span', {}, el('small', { textContent: 'Thời gian' }), el('b', { textContent: timeText(setup.time) })), glyph('down')),
      el('div', { className: 'picker-menu' }, pick(FREE), ...SPEEDS.map(([name, mark, list]) => el('div', { className: 'speed' }, el('small', {}, glyph(mark), name), el('div', { className: 'times-grid' }, ...list.map(pick))))));
    return picker;
  }

  function sides() {
    const side = (value, title, ...content) => el('button', { type: 'button', className: `side-${value} ${setup.side === value ? 'active' : ''}`, title, ariaLabel: title, ariaPressed: String(setup.side === value), onclick: () => set({ side: value }) }, ...content);
    return el('div', { className: 'sides' }, side('w', 'Cầm Trắng', pieceImg('w', 6)), side('random', 'Ngẫu nhiên', glyph('shuffle')), side('b', 'Cầm Đen', pieceImg('b', 6)));
  }

  const invite = (picture, title, text, ...more) => el('div', { className: 'mode-intro' }, art(picture), el('h2', { textContent: title }), el('p', { className: 'muted', textContent: text }), ...more);

  function draw() {
    const { mode } = setup, saved = savedGame(), foe = saved?.level && botOf(saved.level), scroll = form.scrollTop;
    form.replaceChildren(...[
      el('div', { className: 'segments' }, ...MODES.map(([id, text, mark]) => Object.assign(button(text, () => set({ mode: id }), mode === id ? 'active' : '', mark), { disabled: id === 'friend' && !!setup.fen }))),
      saved && el('button', { type: 'button', className: 'resume', onclick: resume }, faceBox(foe?.face ?? 'same'), el('span', {}, el('b', { textContent: 'Chơi tiếp ván dở' }), el('small', { textContent: `${foe ? `Với ${foe.name}` : 'Hai người cùng máy'} · ${Math.ceil(saved.moves.length / 2)} nước` })), glyph('right')),
      setup.fen && el('div', { className: 'notice row' }, el('span', { textContent: 'Bắt đầu từ thế cờ đã chọn.' }), button('Bỏ', () => set({ fen: null }))),
      ...(mode === 'bot' ? bots() : mode === 'friend'
        ? [invite('friends', 'Mời bạn bằng một link', 'Gửi link qua Zalo, Messenger… Người mở link là vào chơi ngay, không cần tài khoản.', nameField())]
        : [invite('same', 'Hai người, một máy', 'Thay nhau đi trên cùng một bàn cờ. Có thể bật tự lật bàn trong Cài đặt.')]),
      el('div', { className: 'start-bar' }, el('div', { className: 'start-options' }, timePicker(), mode !== 'same' && sides()), el('button', { className: 'primary big wide' }, glyph('play'), el('span', { textContent: START[mode] }))),
    ].filter(Boolean));
    form.scrollTop = scroll;
  }

  form.onsubmit = (e) => { e.preventDefault(); submit(); };
  // Bấm ra ngoài thì đóng bảng chọn thời gian.
  document.addEventListener('pointerdown', (e) => { const open = form.querySelector('.picker[open]'); if (open && !open.contains(e.target)) open.open = false; });
  return {
    draw,
    // Chọn đối thủ cho một thế cờ có sẵn.
    from(fen) { set({ fen, side: fen.split(' ')[1], mode: setup.mode === 'friend' ? 'bot' : setup.mode }); },
    clear() { setup.fen = null; },
    mode(mode) { set({ mode, fen: null }); },
  };
}
