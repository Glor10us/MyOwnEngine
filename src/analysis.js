// Quy đổi điểm engine thành xác suất thắng, phân loại nước đi và độ chính xác.
// Điểm ở đây luôn theo góc nhìn của TRẮNG: { cp } hoặc { mate } (mate = 0: thế đã bị chiếu hết).

// Thứ tự này cũng là thứ tự các hàng trong bảng tổng kết.
export const CLASSES = {
  brilliant: { label: 'Thiên tài', mark: '!!' },
  great: { label: 'Tuyệt vời', mark: '!' },
  book: { label: 'Theo sách', mark: '≡' },
  best: { label: 'Tốt nhất', mark: '★' },
  excellent: { label: 'Xuất sắc', mark: '✓' },
  good: { label: 'Tốt', mark: '✓' },
  forced: { label: 'Bắt buộc', mark: '→' },
  inaccuracy: { label: 'Thiếu chính xác', mark: '?!' },
  mistake: { label: 'Sai lầm', mark: '?' },
  miss: { label: 'Bỏ lỡ', mark: '✕' },
  blunder: { label: 'Sai lầm nghiêm trọng', mark: '??' },
};
export const isBad = (kind) => kind === 'inaccuracy' || kind === 'mistake' || kind === 'miss' || kind === 'blunder';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

// Xác suất thắng của Trắng (0..100), theo công thức của Lichess.
export function winPercent(score) {
  if (score.mate !== undefined) return score.winner === 'w' ? 100 : 0;
  return 100 / (1 + Math.exp(-0.00368208 * clamp(score.cp, -1500, 1500)));
}
export const winFor = (score, side) => (side === 'w' ? winPercent(score) : 100 - winPercent(score));

export function formatScore(score) {
  if (score.mate !== undefined) {
    if (score.mate === 0) return score.winner === 'w' ? '1-0' : '0-1';
    return `${score.winner === 'w' ? '' : '-'}M${score.mate}`;
  }
  const v = score.cp / 100;
  return (v > 0 ? '+' : '') + v.toFixed(2);
}

const accuracyOf = (loss) => clamp(103.1668 * Math.exp(-0.04354 * loss) - 3.1669, 0, 100);

// before/after: điểm trước và sau nước đi; mover: 'w' | 'b'; isBest: trùng nước engine chọn.
// Ngưỡng theo xác suất thắng bị mất, giống cách Chess.com công bố (2, 5, 10, 20%).
export function judgeMove(before, after, mover, isBest) {
  const loss = isBest ? 0 : Math.max(0, winFor(before, mover) - winFor(after, mover));
  let kind;
  if (isBest) kind = 'best';
  else if (loss >= 20) kind = 'blunder';
  else if (loss >= 10) kind = 'mistake';
  else if (loss >= 5) kind = 'inaccuracy';
  else if (loss >= 2) kind = 'good';
  else kind = 'excellent';
  return { kind, loss, accuracy: accuracyOf(loss) };
}

function deviation(list) {
  const mean = list.reduce((s, v) => s + v, 0) / list.length;
  return Math.sqrt(list.reduce((s, v) => s + (v - mean) ** 2, 0) / list.length);
}

// Độ quan trọng của từng nước: thế cờ quanh nó càng biến động thì càng nặng.
export function moveWeights(evals) {
  const wins = evals.map((e) => winPercent(e.score));
  const size = Math.min(wins.length, clamp(Math.floor((wins.length - 1) / 10), 2, 8));
  return Array.from({ length: wins.length - 1 }, (_, k) => {
    const start = clamp(k - size + 2, 0, wins.length - size);
    return clamp(deviation(wins.slice(start, start + size)), 0.5, 12);
  });
}

// Độ chính xác của một nhóm nước [{ accuracy, weight }]: trung bình có trọng số gộp với trung bình điều hòa,
// để vài nước sai nặng không bị nhiều nước dễ che mất. null nếu nhóm trống.
export function meanAccuracy(list) {
  if (!list.length) return null;
  const total = list.reduce((s, m) => s + m.weight, 0);
  const weighted = list.reduce((s, m) => s + m.accuracy * m.weight, 0) / total;
  const harmonic = list.length / list.reduce((s, m) => s + 1 / Math.max(1, m.accuracy), 0);
  return (weighted + harmonic) / 2;
}

// Elo ước tính của riêng ván này. Hồi quy trên 6.906 lượt chơi có Elo trong kho ván Lichess 11/2026:
// độ chính xác trung bình ≈ 52,5 + 0,0118 × Elo. Một ván lẻ lệch rất nhiều (±15%), nên chỉ tin một phần
// và kéo về Elo đã biết của người chơi; ván càng ngắn càng ít tin.
export function estimateElo(accuracy, moves, rating = 1400) {
  const performance = (accuracy - 52.5) / 0.0118;
  const trust = (0.5 * moves) / (moves + 10);
  return clamp(Math.round((rating + (performance - rating) * trust) / 50) * 50, 100, 3200);
}
