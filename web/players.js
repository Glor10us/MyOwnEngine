// Hai thanh tên quanh bàn cờ: mặt, tên, Elo, quân đã ăn, đồng hồ, kết quả, lời nói. Và thanh lợi thế.
import { formatScore, winPercent } from '../src/analysis.js';
import { Position } from '../src/board.js';
import { outcomeOf } from '../src/game.js';
import { moverAt, startFen } from './state.js';
import { faceBox } from './art.js';
import { $, el, pieceImg } from './ui.js';
import { clockText } from './play.js';
import { prefs } from './prefs.js';

const VALUE = [0, 1, 3, 3, 5, 9, 0];
const CHAT_MS = 4500, LOW_MS = 20000;

// "0:01:02.9" -> "1:02"; dưới 20 giây thì giữ phần mười.
export function shortClock(text) {
  const [h, m, s] = text.split(':').map(Number), two = (n) => String(n).padStart(2, '0');
  if (h) return `${h}:${two(m)}:${two(Math.floor(s))}`;
  return m === 0 && s < 20 ? `0:${s.toFixed(1).padStart(4, '0')}` : `${m}:${two(Math.floor(s))}`;
}

function countPieces(pos) {
  const counts = [Array(7).fill(0), Array(7).fill(0)];
  for (const p of pos.sq) if (p) counts[p >> 3][p & 7]++;
  return counts;
}

export function createPlayers({ state, play }) {
  const chats = {}; // lời đang nói của mỗi bên: { text, until }

  // Mặt của một bên; ván tải về không có mặt thì dùng quân tốt cùng màu.
  function faceOf(color, className = '') {
    const face = state.faces[color];
    return face ? faceBox(face, className) : el('div', { className: `face-box plain ${color} ${className}`, ariaHidden: 'true' }, pieceImg(color, 1));
  }

  function clockOf(color) {
    if (!state.game) return '';
    if (state.play?.clock && state.ply === state.game.moves.length) return shortClock(clockText(play.remaining(color)));
    for (let k = state.ply - 1; k >= 0; k--) if (moverAt(k) === color && state.game.moves[k].clock) return shortClock(state.game.moves[k].clock);
    const base = Number(state.game.headers.TimeControl?.split('+')[0]);
    return base && state.game.moves.some((m) => m.clock) ? shortClock(clockText(base * 1000)) : '';
  }

  function captured(color, now) {
    const start = countPieces(new Position(startFen())), mine = color === 'w' ? 0 : 1, theirs = 1 - mine, box = el('div', { className: 'captured' });
    for (let type = 1; type <= 5; type++) {
      for (let i = now[theirs][type]; i < start[theirs][type]; i++) box.append(pieceImg(theirs ? 'b' : 'w', type, i === now[theirs][type] ? 'group' : ''));
    }
    const worth = (side) => now[side].reduce((sum, n, type) => sum + n * VALUE[type], 0), lead = worth(mine) - worth(theirs);
    if (lead > 0) box.append(el('b', { textContent: `+${lead}` }));
    return box;
  }

  function bar(color, now, end, h) {
    const clock = clockOf(color), elo = color === 'w' ? h.WhiteElo : h.BlackElo;
    const points = end && (color === 'w' ? end.white : end.black);
    const turn = play.active() && play.turn() === color, running = turn && play.running(), talking = Date.now() < chats[color]?.until;
    return [
      faceOf(color, turn ? 'turn' : ''),
      el('div', { className: `who ${talking ? 'behind' : ''}` },
        el('div', { className: 'name' }, el('b', { textContent: (color === 'w' ? h.White : h.Black) || (color === 'w' ? 'Trắng' : 'Đen') }), elo && el('span', { textContent: elo })),
        captured(color, now)),
      talking && el('div', { className: 'chat', textContent: chats[color].text }),
      points && el('b', { className: `points ${points === '1' ? 'won' : points === '0' ? 'lost' : ''}`, textContent: points }),
      clock && el('div', { className: `clock ${running ? 'running' : ''} ${running && play.remaining(color) < LOW_MS ? 'low' : ''}`, textContent: clock, id: `clock-${color}` }),
    ].filter(Boolean);
  }

  return {
    faceOf,
    draw(pos, headers = state.game?.headers ?? {}) {
      const now = countPieces(pos), end = state.game && outcomeOf(state.game);
      $('player-top').replaceChildren(...bar(state.flipped ? 'w' : 'b', now, end, headers));
      $('player-bottom').replaceChildren(...bar(state.flipped ? 'b' : 'w', now, end, headers));
    },
    // Chỉ cập nhật số trên đồng hồ, không vẽ lại cả trang.
    tick() {
      if (state.view !== 'board' || state.ply !== state.game.moves.length) return;
      for (const color of ['w', 'b']) {
        const node = $(`clock-${color}`);
        if (!node) continue;
        node.textContent = clockOf(color);
        node.classList.toggle('low', play.turn() === color && play.remaining(color) < LOW_MS);
      }
    },
    hush() { delete chats.w; delete chats.b; },
    // Lời nói cạnh tên của bên `color`.
    say(color, text, render) {
      if (!prefs.chat || !text) return;
      const mine = chats[color] = { text, until: Date.now() + CHAT_MS };
      setTimeout(() => { if (chats[color] === mine) { delete chats[color]; render(); } }, CHAT_MS);
    },
    // score: null thì ẩn thanh.
    drawEval(score) {
      const percent = score ? winPercent(score) : 50, box = $('evalbar'), label = $('evaltext'), whiteAhead = percent >= 50;
      box.classList.toggle('off', !score);
      box.classList.toggle('flipped', state.flipped);
      box.style.setProperty('--white', `${percent}%`);
      label.textContent = score ? formatScore(score).replace(/^[+-]/, '').replace(/(\.\d)\d$/, '$1') : '';
      // Chữ nằm ở đầu thanh của bên đang hơn.
      label.classList.toggle('far', whiteAhead === state.flipped);
      label.classList.toggle('on-dark', !whiteAhead);
    },
  };
}
