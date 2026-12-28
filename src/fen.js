// Kiểm tra và làm sạch một thế cờ do người dùng đưa vào.
import { Position } from './board.js';

const HOMES = { K: ['e1', 'h1'], Q: ['e1', 'a1'], k: ['e8', 'h8'], q: ['e8', 'a8'] };

// Trả về FEN chuẩn, hoặc ném lỗi kèm lý do.
export function cleanFen(text) {
  const [board, turn = 'w', castling = '-', ep = '-', half, full] = String(text).trim().split(/\s+/);
  const rows = board.split('/').map((row) => row.replace(/[1-8]/g, (n) => ' '.repeat(Number(n))));
  if (rows.length !== 8 || rows.some((row) => row.length !== 8 || /[^ pnbrqk]/i.test(row))) throw new Error('FEN không hợp lệ: mỗi thế cờ cần đủ 8 hàng, mỗi hàng 8 ô.');
  const count = (letter) => rows.join('').split(letter).length - 1;
  if (count('K') !== 1 || count('k') !== 1) throw new Error('Mỗi bên phải có đúng một vua.');
  if (/p/i.test(rows[0] + rows[7])) throw new Error('Tốt không thể đứng ở hàng 1 hoặc hàng 8.');
  const at = (square) => rows[8 - Number(square[1])][square.charCodeAt(0) - 97];
  const side = turn === 'b' ? 'b' : 'w';
  // Chỉ giữ quyền nhập thành khi vua và xe còn ở chỗ cũ, và ô bắt tốt qua đường khi thật sự có tốt vừa đi hai ô.
  const rights = [...'KQkq'].filter((c) => {
    const king = c === c.toUpperCase() ? 'K' : 'k', [home, corner] = HOMES[c];
    return castling.includes(c) && at(home) === king && at(corner) === (king === 'K' ? 'R' : 'r');
  }).join('');
  const passed = /^[a-h][36]$/.test(ep) && ep[1] === (side === 'w' ? '6' : '3') && at(ep) === ' ' && at(ep[0] + (side === 'w' ? 5 : 4)) === (side === 'w' ? 'p' : 'P');
  const pos = new Position([board, side, rights || '-', passed ? ep : '-', Math.max(0, parseInt(half, 10) || 0), Math.max(1, parseInt(full, 10) || 1)].join(' '));
  if (pos.attacked(pos.kingSq[pos.side ^ 1], pos.side)) throw new Error(`Vua ${side === 'w' ? 'Đen' : 'Trắng'} đang bị chiếu mà lại tới lượt ${side === 'w' ? 'Trắng' : 'Đen'}. Hãy đổi lượt đi.`);
  return pos.fen();
}
