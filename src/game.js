// Luật kết thúc ván: chiếu hết, hết nước, lặp ba lần, 50 nước, thiếu quân.
import { Position, F_EP } from './board.js';

const WINNER = { w: '1-0', b: '0-1' };

// Hai thế là một khi cùng quân, lượt đi, quyền nhập thành và khả năng bắt tốt qua đường thật sự.
function repetitionKey(fen) {
  const [board, side, castling, ep] = fen.split(' ');
  const real = ep !== '-' && new Position(fen).legalMoves().some((m) => (m >> 17) & F_EP);
  return `${board} ${side} ${castling} ${real ? ep : '-'}`;
}

// Không bên nào còn đủ quân để chiếu hết.
export function insufficientMaterial(pos) {
  const minors = [];
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const type = pos.sq[s] & 7;
    if (type === 1 || type === 4 || type === 5) return false;
    if (type === 2 || type === 3) minors.push({ type, shade: ((s >> 4) + (s & 7)) & 1 });
  }
  if (minors.length <= 1) return true;
  return minors.every((p) => p.type === 3 && p.shade === minors[0].shade);
}

// `fens`: mọi thế từ đầu ván tới hiện tại. Trả về { score, reason } hoặc null nếu ván chưa xong.
export function gameResult(fens) {
  const pos = new Position(fens.at(-1));
  if (!pos.legalMoves().length) {
    return pos.inCheck()
      ? { score: WINNER[pos.side ? 'w' : 'b'], reason: 'chiếu hết' }
      : { score: '1/2-1/2', reason: 'hết nước đi' };
  }
  if (insufficientMaterial(pos)) return { score: '1/2-1/2', reason: 'không đủ quân chiếu hết' };
  if (pos.half >= 100) return { score: '1/2-1/2', reason: 'luật 50 nước' };
  // Trước nước ăn quân hay đi tốt gần nhất thì không thể lặp lại.
  const keys = fens.slice(-pos.half - 1).map(repetitionKey);
  if (keys.filter((k) => k === keys.at(-1)).length >= 3) return { score: '1/2-1/2', reason: 'lặp lại ba lần' };
  return null;
}

// Bên `loser` hết giờ: thua, trừ khi đối phương chỉ còn vua.
export function timeoutResult(fen, loser) {
  const other = loser === 'w' ? 1 : 0;
  const bare = !new Position(fen).sq.some((p) => p && (p >> 3) === other && (p & 7) !== 6);
  return bare ? { score: '1/2-1/2', reason: 'hết giờ, đối phương chỉ còn vua' }
    : { score: WINNER[loser === 'w' ? 'b' : 'w'], reason: 'hết giờ' };
}
