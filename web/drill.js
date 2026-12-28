// Chế độ luyện: xem một biến có lời giảng, hoặc tự đi từng nước và được sửa ngay.
// Dùng cho khai cuộc, câu đố và "thử lại nước sai". Bài đang học nằm ở state.drill.
import { Position, START_FEN } from '../src/board.js';
import { parsePgn, toSan } from '../src/pgn.js';
import { moveSound, playSound } from './sound.js';

const REPLY_MS = 450;

// Đổi dãy UCI thành mục giống parsePgn.
export function movesFromUci(fen, list) {
  const pos = new Position(fen);
  return list.map((uci) => {
    const m = pos.parseMove(uci);
    const entry = { san: toSan(pos, m), uci, clock: null };
    pos.makeMove(m);
    entry.fen = pos.fen();
    return entry;
  });
}

export function createDrill({ state, render, prepare }) {
  let timer = null;
  const moves = () => state.game.moves;
  const lastFen = () => moves().at(-1)?.fen ?? state.game.startFen;
  const turn = () => lastFen().split(' ')[1];
  const expected = () => state.drill?.full[moves().length] ?? null;
  const practicing = () => state.drill?.mode === 'practice';

  function show(drill, mode) {
    clearTimeout(timer);
    prepare();
    state.drill = { ...drill, mode, done: false, wrong: null, mistakes: 0 };
    state.game = {
      headers: { White: drill.side === 'w' ? 'Bạn' : 'Đối phương', Black: drill.side === 'b' ? 'Bạn' : 'Đối phương', Event: drill.title, Result: '*' },
      startFen: drill.startFen,
      moves: mode === 'study' ? [...drill.full] : [],
    };
    Object.assign(state, { ply: 0, branch: [], selected: null, promo: null, hint: 0, view: 'review', flipped: drill.side === 'b' });
    render();
    if (mode === 'practice') reply();
  }

  function push(entry) {
    moves().push(entry);
    state.ply = moves().length;
    state.selected = state.promo = null;
    state.hint = 0;
    moveSound(entry.san);
  }

  // Máy đi thay đối phương khi tới lượt.
  function reply() {
    const { drill } = state;
    if (!drill || drill.done) return;
    if (!expected()) {
      drill.done = true;
      playSound('correct');
      render();
      drill.onDone?.(drill);
      return;
    }
    if (turn() === drill.side) return;
    timer = setTimeout(() => {
      if (state.drill !== drill) return;
      push(expected());
      render();
      reply();
    }, REPLY_MS);
  }

  return {
    practicing, expected,
    active: () => !!state.drill,
    canMove: () => practicing() && !state.drill.done && !!expected() && turn() === state.drill.side && state.ply === moves().length,

    // Bài học theo văn bản PGN có lời giảng.
    line({ title, text, side, ...rest }, mode = 'study') {
      show({ kind: 'line', title, side, startFen: START_FEN, full: parsePgn(text).moves, ...rest }, mode);
    },
    puzzle({ title, fen, solution, ...rest }) {
      show({ kind: 'puzzle', title, startFen: fen, side: fen.split(' ')[1], full: movesFromUci(fen, solution), ...rest }, 'practice');
    },
    restart: (mode) => { if (state.drill) show(state.drill, mode); },
    leave() {
      clearTimeout(timer);
      state.drill = null;
    },

    move(uci) {
      const { drill } = state;
      const want = expected();
      const [entry] = movesFromUci(lastFen(), [uci]);
      const mates = drill.kind === 'puzzle' && entry.san.endsWith('#');
      if (uci !== want.uci && !mates) {
        drill.wrong = entry.san;
        drill.mistakes++;
        state.selected = state.promo = null;
        playSound('wrong');
        render();
        drill.onWrong?.(drill);
        return;
      }
      drill.wrong = null;
      push(uci === want.uci ? want : entry);
      if (mates) drill.full.length = moves().length; // chiếu hết bằng cách khác vẫn là đúng
      render();
      reply();
    },
    // Dùng gợi ý thì không tính là tự giải được.
    usedHint() {
      const { drill } = state;
      if (drill.mistakes++ === 0) drill.onWrong?.(drill);
    },
  };
}
