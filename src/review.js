// Chấm cả ván: phân loại từng nước, độ chính xác, Elo ước tính, bước ngoặt. Không đụng tới giao diện.
import { Position, START_FEN } from './board.js';
import { CLASSES, isBad, judgeMove, meanAccuracy, moveWeights, winFor } from './analysis.js';
import { moveTactics } from './tactics.js';
import { phaseOf } from './coach.js';
import { outcomeOf } from './game.js';
import { inBook } from './opening-book.js';

export const fenAt = (game, i) => (i ? game.moves[i - 1].fen : game.startFen);
export const moverOf = (game, k) => ((game.startFen.split(' ')[1] === 'w') === (k % 2 === 0) ? 'w' : 'b');
export const PHASES = { opening: 'Khai cuộc', middlegame: 'Trung cuộc', endgame: 'Tàn cuộc' };

// "14… b5"
export function moveLabel(game, k) {
  const [, side, , , , full] = game.startFen.split(' ');
  const slot = k + (side === 'b' ? 1 : 0);
  return `${(Number(full) || 1) + Math.floor(slot / 2)}${slot % 2 ? '…' : '.'} ${game.moves[k].san}`;
}

// ---------- Phân loại một nước ----------

const VALUE = [0, 1, 3, 3, 5, 9, 0];

// Nước ai cũng thấy: chiếu hết ngay, ăn lại, ăn quân treo, ăn quân lớn hơn.
function obvious(game, k, pos, tactics) {
  const { uci } = game.moves[k], m = pos.parseMove(uci), to = (m >> 7) & 127;
  const victim = pos.sq[to] & 7;
  if (game.moves[k].san.endsWith('#')) return true;
  if (!victim) return false;
  const recapture = k > 0 && game.moves[k - 1].uci.slice(2, 4) === uci.slice(2, 4);
  return recapture || VALUE[victim] >= VALUE[pos.sq[m & 127] & 7] || tactics.some((t) => t.type === 'hanging');
}

// evals[i]: đánh giá thế sau i nước, { score, best, lines? }. judged: kết quả đã có của các nước khác.
// Trả về { kind, loss, accuracy }, hoặc null khi chưa đủ đánh giá.
export function judgeAt(game, evals, judged, k) {
  const before = evals[k], after = evals[k + 1], move = game.moves[k];
  if (!before || !after || !move) return null;
  const mover = moverOf(game, k), fen = fenAt(game, k), pos = new Position(fen);
  const legal = pos.legalMoves().length;
  if (legal === 1) return { kind: 'forced', loss: 0, accuracy: 100 };
  const base = judgeMove(before.score, after.score, mover, move.uci === before.best);
  const as = (kind) => ({ ...base, kind });

  if (k < 30 && base.loss < 8 && game.startFen === START_FEN && inBook(move.fen) && (k === 0 || inBook(fen))) return as('book');

  const had = winFor(before.score, mover), has = winFor(after.score, mover);
  if (base.loss < 2) {
    // Nếu không tìm ra nước này thì nước tốt kế tiếp còn được bao nhiêu.
    const second = before.lines?.find((l) => l.pv[0] !== move.uci);
    const other = second ? winFor(second.score, mover) : null;
    const tactics = moveTactics(fen, move.uci);
    if (has > 50 && (other ?? had) < 95 && tactics.some((t) => t.type === 'sacrifice')) return as('brilliant');
    if (other !== null && had - other >= 20 && has >= 45 && legal > 4 && !obvious(game, k, pos, tactics)) return { ...as('great'), other };
  }
  // Đối phương vừa sai mà không tận dụng được, nhưng cũng chưa đến mức hỏng ván.
  if (base.loss >= 10 && judged[k - 1]?.loss >= 10 && had >= 65 && has >= 35) return as('miss');
  return base;
}

// Chấm lại quanh thế thứ i vừa có đánh giá. Nước sau phụ thuộc lỗi của nước trước nên chấm cả i + 1.
export function judgeAround(game, evals, judged, i) {
  for (const k of [i - 1, i, i + 1]) {
    const result = judgeAt(game, evals, judged, k);
    if (result) judged[k] = result;
  }
}

// ---------- Tổng kết ----------

// Bước ngoặt: nước sai mà từ đó bên thua không còn trở lại được.
function turningPoint(game, evals, loser) {
  for (let k = game.moves.length - 1; k >= 0; k--) {
    if (moverOf(game, k) !== loser) continue;
    const had = winFor(evals[k].score, loser), has = winFor(evals[k + 1].score, loser);
    if (had > 45 && has > 45) return -1;
    if (had >= 30 && had - has >= 10) return k;
  }
  return -1;
}

const best = (evals, side) => Math.max(...evals.map((e) => winFor(e.score, side)));

// Một, hai câu kể lại ván đấu. names: { w, b } là tên gọi hai bên.
function storyOf(game, evals, sides, names) {
  const out = [], other = { w: 'b', b: 'w' };
  const winner = { '1-0': 'w', '0-1': 'b' }[game.headers.Result];
  const Name = (side) => names[side][0].toUpperCase() + names[side].slice(1);
  if (winner) {
    const loser = other[winner], k = turningPoint(game, evals, loser);
    const last = winFor(evals.at(-1).score, loser), why = outcomeOf(game)?.reason;
    if (last >= 65) out.push(`${Name(loser)} thua dù thế cuối đang tốt hơn.`);
    else if (last >= 35) out.push(`${Name(loser)} thua${why ? ` vì ${why}` : ''} khi thế cờ vẫn còn chơi được.`);
    else if (best(evals, loser) >= 85) out.push(`${Name(loser)} từng có thế thắng nhưng để tuột mất.`);
    if (k >= 0) out.push(`Bước ngoặt là nước ${moveLabel(game, k)} của ${names[loser]}.`);
    else if (!out.length) out.push(`${Name(winner)} nắm ưu thế từ sớm và giữ tới cuối ván.`);
  } else if (game.headers.Result === '1/2-1/2') {
    const missed = ['w', 'b'].filter((s) => best(evals, s) >= 85);
    out.push(missed.length === 1 ? `${Name(missed[0])} đã bỏ lỡ một thế thắng.` : missed.length ? 'Cả hai đều từng có thế thắng, cuối cùng hòa.' : 'Thế cờ cân bằng gần như cả ván.');
  }
  const [a, b] = [sides.w.accuracy ?? 0, sides.b.accuracy ?? 0];
  if (a >= 90 && b >= 90) out.push('Hai bên đều chơi rất chính xác.');
  else if (a < 65 && b < 65) out.push('Cả hai còn mắc nhiều lỗi, xem lại từng nước sẽ học được nhiều.');
  return out.join(' ');
}

// Những nước đáng dừng lại xem, theo thứ tự trong ván.
export function keyMoments(judged, limit = 6) {
  const rank = (j) => (j.kind === 'brilliant' ? 40 : j.kind === 'great' ? 22 : isBad(j.kind) && j.kind !== 'inaccuracy' ? j.loss : 0);
  return judged.map((j, k) => [k, j ? rank(j) : 0]).filter(([, r]) => r).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([k]) => k).sort((a, b) => a - b);
}

// Cần đánh giá của mọi thế. names: { w, b } để gọi tên trong câu tóm tắt.
export function reportOf(game, evals, judged, names = { w: 'Trắng', b: 'Đen' }) {
  const weights = moveWeights(evals);
  const list = judged.map((j, k) => ({ ...j, k, side: moverOf(game, k), weight: weights[k], phase: phaseOf(new Position(fenAt(game, k))) }));
  const sides = {};
  for (const side of ['w', 'b']) {
    const mine = list.filter((m) => m.side === side);
    sides[side] = {
      accuracy: meanAccuracy(mine),
      counts: Object.fromEntries(Object.keys(CLASSES).map((kind) => [kind, mine.filter((m) => m.kind === kind).length])),
      phases: Object.fromEntries(Object.keys(PHASES).map((phase) => [phase, meanAccuracy(mine.filter((m) => m.phase === phase))])),
      moves: mine.length,
    };
  }
  return { sides, moments: keyMoments(judged), story: storyOf(game, evals, sides, names) };
}
