// Quy đổi điểm engine thành xác suất thắng, phân loại nước đi và độ chính xác.
// Điểm ở đây luôn theo góc nhìn của TRẮNG: { cp } hoặc { mate } (mate = 0: thế đã bị chiếu hết).

export const CLASSES = {
  brilliant: { label: 'Thiên tài', mark: '!!' },
  book: { label: 'Theo sách', mark: '≡' },
  forced: { label: 'Bắt buộc', mark: '→' },
  best: { label: 'Tốt nhất', mark: '★' },
  excellent: { label: 'Rất tốt', mark: '✓' },
  good: { label: 'Tốt', mark: '✓' },
  inaccuracy: { label: 'Thiếu chính xác', mark: '?!' },
  mistake: { label: 'Sai lầm', mark: '?' },
  blunder: { label: 'Sai lầm nghiêm trọng', mark: '??' },
};

// Xác suất thắng của Trắng (0..100), theo công thức của Lichess.
export function winPercent(score) {
  if (score.mate !== undefined) return score.winner === 'w' ? 100 : 0;
  const cp = Math.max(-1500, Math.min(1500, score.cp));
  return 100 / (1 + Math.exp(-0.00368208 * cp));
}

export function formatScore(score) {
  if (score.mate !== undefined) {
    if (score.mate === 0) return score.winner === 'w' ? '1-0' : '0-1';
    return `${score.winner === 'w' ? '' : '-'}M${score.mate}`;
  }
  const v = score.cp / 100;
  return (v > 0 ? '+' : '') + v.toFixed(2);
}

// before/after: điểm trước và sau nước đi; mover: 'w' | 'b'; isBest: trùng nước engine chọn.
export function judgeMove(before, after, mover, isBest) {
  const sign = mover === 'w' ? 1 : -1;
  const loss = isBest ? 0 : Math.max(0, (winPercent(before) - winPercent(after)) * sign);
  let kind;
  if (isBest) kind = 'best';
  else if (loss >= 20) kind = 'blunder';
  else if (loss >= 10) kind = 'mistake';
  else if (loss >= 5) kind = 'inaccuracy';
  else if (loss >= 2) kind = 'good';
  else kind = 'excellent';
  const accuracy = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));
  return { kind, loss, accuracy };
}
