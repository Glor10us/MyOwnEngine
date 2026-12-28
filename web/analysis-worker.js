// Web Worker: chạy engine của dự án để đánh giá từng thế cờ mà không làm đơ giao diện.
import { Engine, MATE, MATE_BOUND } from '../src/engine.js';

const engine = new Engine({ hashMB: 32 });

// Nhận { id, fen, moves, movetime }; trả về điểm theo góc nhìn của Trắng.
// Có `weak` thì chỉ trả về nước đi kiểu người mới chơi.
self.onmessage = ({ data: { id, fen, moves, movetime, weak } }) => {
  engine.setPosition(fen, moves);
  if (weak) {
    self.postMessage({ id, result: { best: engine.pickWeak(weak) } });
    return;
  }
  const pos = engine.pos;
  const side = pos.side === 0 ? 'w' : 'b';
  const other = side === 'w' ? 'b' : 'w';

  if (!pos.legalMoves().length) {
    const score = pos.inCheck() ? { mate: 0, winner: other } : { cp: 0 };
    self.postMessage({ id, result: { score, best: null, pv: [], depth: 0 } });
    return;
  }

  let depth = 0, pv = [];
  const best = engine.search({ movetime }, (line) => {
    const t = line.split(' ');
    depth = Number(t[2]);
    pv = t.slice(t.indexOf('pv') + 1);
  });
  const raw = engine.lastScore;
  let score;
  if (Math.abs(raw) > MATE_BOUND) {
    score = { mate: Math.ceil((MATE - Math.abs(raw)) / 2), winner: raw > 0 ? side : other };
  } else score = { cp: side === 'w' ? raw : -raw };

  self.postMessage({ id, result: { score, best, pv: pv[0] === best ? pv : [best], depth } });
};
