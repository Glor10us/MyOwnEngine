// Chế độ luyện: xem một biến có lời giảng, hoặc tự đi từng nước và được sửa ngay.
// Dùng cho khai cuộc, câu đố, bài tập và "thử lại nước sai". Bài đang học nằm ở state.drill.
import { Position, START_FEN } from '../src/board.js';
import { parsePgn, toSan } from '../src/pgn.js';
import { moveSound, playSound } from './sound.js';
import { showGame, unselect } from './state.js';

const REPLY_MS = 450, SETUP_MS = 700;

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

// prepare(): dừng việc đang làm trước khi mở bài.
export function createDrill({ state, render, prepare }) {
  let timer = null;
  const moves = () => state.game.moves;
  const lastFen = () => moves().at(-1)?.fen ?? state.game.startFen;
  const turn = () => lastFen().split(' ')[1];
  const expected = () => (state.drill && !state.drill.mated ? state.drill.full[moves().length] ?? null : null);
  const practicing = () => state.drill?.mode === 'practice';

  function show(drill, mode) {
    clearTimeout(timer);
    prepare();
    state.drill = { ...drill, mode, done: false, wrong: null, mistakes: 0, found: false, revealed: false, mated: false };
    const names = drill.names ?? { w: drill.side === 'w' ? 'Bạn' : 'Đối phương', b: drill.side === 'b' ? 'Bạn' : 'Đối phương' };
    showGame({ headers: { White: names.w, Black: names.b, Event: drill.title, Result: '*' }, startFen: drill.startFen, moves: mode === 'study' ? [...drill.full] : [] },
      { viewer: drill.side, flipped: drill.side === 'b' });
    render();
    if (mode === 'practice') reply(turn() === drill.side ? REPLY_MS : SETUP_MS);
  }

  function push(entry) {
    moves().push(entry);
    state.ply = moves().length;
    unselect();
    moveSound(entry.san);
  }

  // Máy đi thay đối phương khi tới lượt; đi thay cả hai bên khi đang cho xem lời giải.
  function reply(wait = REPLY_MS) {
    const { drill } = state;
    if (!drill || drill.done) return;
    if (!expected()) {
      drill.done = true;
      playSound(drill.revealed ? 'end' : 'correct');
      drill.onDone?.(drill);
      render();
      return;
    }
    if (turn() === drill.side && !drill.revealed) return;
    timer = setTimeout(() => {
      if (state.drill !== drill) return;
      push(expected());
      render();
      reply(drill.revealed ? 800 : REPLY_MS);
    }, wait);
  }

  return {
    practicing, expected,
    active: () => !!state.drill,
    canMove: () => practicing() && !state.drill.done && !state.drill.revealed && !!expected() && turn() === state.drill.side && state.ply === moves().length,

    // Bài học theo văn bản PGN có lời giảng.
    line({ title, text, side, ...rest }, mode = 'study') {
      show({ kind: 'line', title, side, startFen: START_FEN, full: parsePgn(text).moves, ...rest }, mode);
    },
    // solution: các nước UCI. side: bên người học cầm; nếu bên kia tới lượt thì máy đi nước đầu.
    puzzle({ title, fen, solution, side = fen.split(' ')[1], ...rest }) {
      show({ kind: 'puzzle', title, startFen: fen, side, full: movesFromUci(fen, solution), ...rest }, 'practice');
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
        unselect();
        playSound('wrong');
        drill.onWrong?.(drill);
        render();
        return;
      }
      Object.assign(drill, { wrong: null, found: true, mated: mates }); // chiếu hết bằng cách khác vẫn là đúng
      push(uci === want.uci ? want : entry);
      render();
      reply();
    },
    // Dùng gợi ý thì không tính là tự giải được.
    usedHint() {
      const { drill } = state;
      if (drill.mistakes++ === 0) drill.onWrong?.(drill);
    },
    // Chịu thua: máy đi hết phần còn lại.
    reveal() {
      const { drill } = state;
      if (!practicing() || drill.done || drill.revealed) return;
      this.usedHint();
      drill.revealed = true;
      drill.wrong = null;
      state.ply = moves().length;
      unselect();
      render();
      reply(300);
    },
  };
}
