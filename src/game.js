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

// ---------- Kết quả ghi trong PGN ----------

// Lý do kết thúc theo cách ghi của Chess.com và Lichess. Thứ tự quan trọng: dòng đặc biệt đứng trước.
const REASONS = [
  [/checkmate/i, 'mate', 'chiếu hết'], [/resign/i, 'resign', 'đầu hàng'], [/timeout vs/i, 'draw', 'hết giờ, bên kia không đủ quân chiếu hết'],
  [/on time|time forfeit/i, 'time', 'hết giờ'], [/abandon/i, 'resign', 'bỏ ván'], [/repetition/i, 'draw', 'lặp lại ba lần'], [/stalemate/i, 'draw', 'hết nước đi'],
  [/agreement/i, 'draw', 'thỏa thuận hòa'], [/insufficient/i, 'draw', 'không đủ quân chiếu hết'], [/50-move|fifty/i, 'draw', 'luật 50 nước'],
];
const OWN = { 'chiếu hết': 'mate', 'đầu hàng': 'resign' };

// { winner: 'w' | 'b' | null, white, black, score, how: 'mate' | 'resign' | 'time' | 'draw', reason }, hoặc null nếu ván chưa xong.
export function outcomeOf({ headers, moves }) {
  const points = { '1-0': ['1', '0'], '0-1': ['0', '1'], '1/2-1/2': ['½', '½'] }[headers?.Result];
  if (!points) return null;
  const winner = points[0] === '1' ? 'w' : points[0] === '0' ? 'b' : null;
  const term = headers.Termination ?? '';
  let how = winner ? 'resign' : 'draw', reason = '';
  const known = REASONS.find(([pattern]) => pattern.test(term));
  if (known) [, how, reason] = known;
  else if (/[^\x00-\x7f]/.test(term)) { reason = term; how = !winner ? 'draw' : term.startsWith('hết giờ') ? 'time' : OWN[term] ?? 'resign'; } // ván chơi ở đây ghi sẵn tiếng Việt
  else if (moves?.at(-1)?.san.endsWith('#')) { how = 'mate'; reason = 'chiếu hết'; }
  else if (winner && /normal/i.test(term)) reason = 'đầu hàng';
  if (!winner) how = 'draw';
  return { winner, white: points[0], black: points[1], score: points.join(' – '), how, reason };
}
