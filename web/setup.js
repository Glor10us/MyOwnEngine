// Trang Chơi: chọn đối thủ, thời gian, bên cầm quân. Ba kiểu: với máy, với bạn qua link, hai người cùng máy.
import { GROUPS, LEVELS, botOf, eloText } from './bots.js';
import { nameField } from './online.js';
import { savedGame } from './play.js';
import { $, button, el, faceBox, pieceImg } from './ui.js';

const MODES = [['bot', '🤖 Với máy'], ['friend', '🔗 Với bạn'], ['same', '👥 Cùng máy']];
const TIMES = [['', '∞'], ['60+0', '1 phút'], ['60+1', '1 | 1'], ['180+0', '3 phút'], ['180+2', '3 | 2'], ['300+0', '5 phút'], ['600+0', '10 phút'], ['900+10', '15 | 10'], ['1800+0', '30 phút']];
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
    const bot = botOf(setup.bot);
    return [
      el('div', { className: 'bot-card' }, faceBox(bot.face, 'huge'), el('div', {}, el('b', { textContent: bot.name }), el('span', { className: 'elo', textContent: eloText(bot) }), el('p', { textContent: `“${bot.about}”` }))),
      ...GROUPS.map(([name, from, to]) => el('div', { className: 'bot-group' }, el('h3', { textContent: name }), el('div', { className: 'bots' },
        ...LEVELS.slice(from, to).map((l) => el('button', { type: 'button', className: l.id === setup.bot ? 'active' : '', title: `${l.name}, Elo ${eloText(l)}`, onclick: () => set({ bot: l.id }) },
          el('span', { className: 'face', textContent: l.face }), el('small', { textContent: eloText(l) })))))),
    ];
  }

  function draw() {
    const { mode } = setup, saved = savedGame(), scroll = form.scrollTop;
    const side = (value, title, ...content) => el('button', { type: 'button', className: setup.side === value ? 'active' : '', title, ariaPressed: String(setup.side === value), onclick: () => set({ side: value }) }, ...content);
    form.replaceChildren(...[
      saved && button(`▶ Chơi tiếp ván dở${saved.level ? ` với ${botOf(saved.level)?.name ?? 'máy'}` : ''} (${Math.ceil(saved.moves.length / 2)} nước)`, resume, 'resume'),
      setup.fen && el('div', { className: 'notice row' }, el('span', { textContent: 'Bắt đầu từ thế cờ đã chọn.' }), button('Bỏ', () => set({ fen: null }))),
      el('div', { className: 'segments' }, ...MODES.map(([id, text]) => Object.assign(button(text, () => set({ mode: id }), mode === id ? 'active' : ''), { disabled: id === 'friend' && !!setup.fen }))),
      ...(mode === 'bot' ? bots() : [el('p', { className: 'muted', textContent: mode === 'friend' ? 'Tạo một link rồi gửi cho bạn của bạn qua Zalo, Messenger… Người mở link là vào chơi ngay, không cần tài khoản.' : 'Hai người thay nhau đi trên cùng một máy.' }), mode === 'friend' && nameField()]),
      el('h3', { textContent: 'Thời gian mỗi bên' }),
      el('div', { className: 'times-grid' }, ...TIMES.map(([value, text]) => Object.assign(button(text, () => set({ time: value }), setup.time === value ? 'active' : ''), { title: value ? '' : 'Không giới hạn' }))),
      ...(mode === 'same' ? [] : [el('h3', { textContent: 'Bạn cầm' }), el('div', { className: 'sides' }, side('w', 'Trắng', pieceImg('w', 6)), side('random', 'Ngẫu nhiên', '?'), side('b', 'Đen', pieceImg('b', 6)))]),
      el('button', { className: 'primary big', textContent: START[mode] }),
    ].filter(Boolean));
    form.scrollTop = scroll;
  }

  form.onsubmit = (e) => { e.preventDefault(); submit(); };
  return {
    draw,
    // Chọn đối thủ cho một thế cờ có sẵn.
    from(fen) { set({ fen, side: fen.split(' ')[1], mode: setup.mode === 'friend' ? 'bot' : setup.mode }); },
    clear() { setup.fen = null; },
    mode(mode) { set({ mode, fen: null }); },
  };
}
