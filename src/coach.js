// Lời giảng của huấn luyện viên: mục đích của nước đi, vì sao sai, và nên làm gì tiếp theo.
import { Position, F_CAP, F_CASTLE } from './board.js';
import { uciLineToSan } from './pgn.js';
import { isBad, winFor } from './analysis.js';
import { THEMES, attackersOf, moveTactics, lineTactics, nameOf, tacticsIn } from './tactics.js';

const NAMES = ['', 'tốt', 'mã', 'tượng', 'xe', 'hậu', 'vua'];
const VAL = [0, 1, 3, 3, 5, 9, 0];
const CENTER = new Set(['d4', 'e4', 'd5', 'e5']);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const homeRank = (side) => (side ? 7 : 0);

const squares = (pos) => Array.from({ length: 128 }, (_, s) => s).filter((s) => !(s & 0x88) && pos.sq[s]);
const has = (pos, piece, file, rank) => pos.sq[rank * 16 + file] === piece;

export function phaseOf(pos) {
  let weight = 0;
  for (const s of squares(pos)) weight += [0, 0, 1, 1, 2, 4, 0][pos.sq[s] & 7];
  if (weight <= 8) return 'endgame';
  return pos.full <= 12 && weight >= 18 ? 'opening' : 'middlegame';
}

const isPassed = (pos, s, side) => {
  const step = side ? -1 : 1, foe = 1 | ((side ^ 1) << 3);
  for (let r = (s >> 4) + step; r > 0 && r < 7; r += step) {
    for (const f of [-1, 0, 1]) { const t = r * 16 + (s & 7) + f; if (!(t & 0x88) && pos.sq[t] === foe) return false; }
  }
  return true;
};
const fileHasPawn = (pos, file, side) => {
  for (let r = 1; r < 7; r++) if (has(pos, 1 | (side << 3), file, r)) return true;
  return false;
};

// Mục đích của một nước đi, tối đa ba ý.
export function describeMove(fen, uci) {
  const pos = new Position(fen);
  const m = pos.parseMove(uci);
  if (!m) return [];
  const from = m & 127, to = (m >> 7) & 127, flags = m >> 17;
  const us = pos.side, foe = us ^ 1, type = pos.sq[from] & 7, target = nameOf(to), phase = phaseOf(pos);
  const out = [];
  const victim = flags & F_CAP ? pos.sq[to] & 7 || 1 : 0;
  const threatened = tacticsIn(fen).filter((t) => t.type === 'hanging' && t.by === foe).map((t) => t.squares[0]);
  const lines = (type === 1 && Math.abs(to - from) >= 16 && phase === 'opening' && !victim) ? (from & 7) : -1;
  if (flags & F_CASTLE) out.push('nhập thành để đưa vua vào nơi an toàn và đưa xe vào cuộc');
  if (victim) out.push(`ăn ${NAMES[victim]} ${target}`);
  pos.makeMove(m);
  const after = tacticsIn(pos.fen());
  const check = pos.inCheck();
  if (check) out.push('chiếu vua');
  if (threatened.includes(nameOf(from)) && !after.some((t) => t.type === 'hanging' && t.squares[0] === target && t.by === foe)) {
    out.push(`đưa ${NAMES[type]} khỏi chỗ bị tấn công`);
  } else {
    const saved = threatened.find((s) => s !== nameOf(from) && !after.some((t) => t.type === 'hanging' && t.by === foe && t.squares[0] === s));
    if (saved) out.push(`bảo vệ quân ở ${saved}`);
  }
  if (!check) {
    const hit = squares(pos).find((s) => (pos.sq[s] >> 3) === foe && (pos.sq[s] & 7) !== 6
      && attackersOf(pos.sq, s, us).includes(to) && ((pos.sq[s] & 7) > 1 ? VAL[pos.sq[s] & 7] > VAL[type] : false || !attackersOf(pos.sq, s, foe).length));
    if (hit !== undefined) out.push(`tấn công ${NAMES[pos.sq[hit] & 7]} ${nameOf(hit)}`);
  }
  if ((type === 2 || type === 3) && from >> 4 === homeRank(us) && phase === 'opening') {
    if (type === 3 && [1, 6].includes(to & 7) && to >> 4 === (us ? 6 : 1)) out.push('đặt tượng lên đường chéo dài (fianchetto)');
    else out.push(`phát triển ${NAMES[type]}`);
  }
  if (type === 1 && CENTER.has(target)) out.push('chiếm trung tâm');
  else if (type === 1 && (to & 7) === 2 && phase === 'opening' && !victim) out.push('gây sức ép lên trung tâm từ cánh');
  if (lines === 3 || lines === 4) out.push('mở đường cho tượng và hậu');
  if (lines === 1 || lines === 6) { if (Math.abs(to - from) === 16) out.push('chuẩn bị fianchetto tượng'); }
  if ((target === 'h3' || target === 'a3' || target === 'h6' || target === 'a6') && type === 1 && !victim && phase === 'opening') out.push(`giữ ô ${target[0] === 'h' ? 'g' : 'b'}${us ? 5 : 4}, không cho quân bên kia nhảy vào`);
  if (type === 4 && !fileHasPawn(pos, to & 7, us) && (from & 7) !== (to & 7)) {
    out.push(fileHasPawn(pos, to & 7, foe) ? 'đưa xe vào cột nửa mở' : 'đưa xe vào cột mở');
  }
  if (type === 1 && phase === 'endgame' && isPassed(pos, to, us)) out.push('đẩy tốt thông tiến gần ô phong cấp');
  if (type === 6 && phase === 'endgame' && !(flags & F_CASTLE)) out.push('đưa vua vào cuộc: tàn cuộc thì vua là quân mạnh');
  return out.slice(0, 3);
}

const colorOf = (side) => (side ? 'b' : 'w');
const mateFor = (score, side) => score.mate !== undefined && score.winner === colorOf(side);

// Nước đi vi phạm nguyên tắc nào của khai cuộc. `history`: các nước UCI trước đó.
function principle(pos, uci, history) {
  if (phaseOf(pos) !== 'opening') return '';
  const from = uci.slice(0, 2), type = pos.sq[(from.charCodeAt(0) - 97) + (from[1] - 1) * 16] & 7;
  const mine = history.filter((_, i) => (history.length - i) % 2 === 0);
  if (type === 5 && pos.full <= 6) return 'Nguyên tắc: đừng đưa hậu ra sớm, đối phương sẽ vừa phát triển quân vừa đuổi hậu.';
  const target = uci.slice(2, 4), quiet = !pos.sq[(target.charCodeAt(0) - 97) + (target[1] - 1) * 16];
  if ((type === 2 || type === 3) && quiet && mine.some((u) => u.slice(2, 4) === from)) return 'Nguyên tắc: trong khai cuộc, tránh đi một quân hai lần khi các quân khác chưa ra trận.';
  if (type === 6) return 'Nguyên tắc: giữ quyền nhập thành, đừng di chuyển vua sớm.';
  if (type === 1 && 'ahg'.includes(from[0])) return 'Nguyên tắc: ưu tiên trung tâm và phát triển quân, hạn chế đi tốt biên.';
  return '';
}

// Giải thích một nước đã đi. before/after: kết quả engine { score, best, pv } trước và sau nước đó.
// us, them: cách gọi bên vừa đi và bên kia ("bạn", "đối phương", "Trắng"…).
export function explainMove({ fen, uci, before, after, judged, history = [], us = 'bạn', them = 'đối phương' }) {
  const pos = new Position(fen), side = pos.side;
  const out = [];
  const own = moveTactics(fen, uci);
  if (!isBad(judged.kind)) {
    const purpose = describeMove(fen, uci);
    const tactic = own.find((t) => t.type !== 'hanging');
    if (tactic) out.push(`${THEMES[tactic.type]}: ${tactic.text}.`);
    if (purpose.length) out.push(`${cap(purpose.join(', '))}.`);
    if (judged.kind === 'forced') out.push('Đây là nước hợp lệ duy nhất.');
    if (judged.kind === 'great') out.push(judged.other < 35 ? 'Đây là nước duy nhất cứu được thế cờ.' : winFor(after.score, colorOf(side)) >= 65 ? 'Đây là nước duy nhất giữ được ưu thế, các nước khác kém hẳn.' : 'Đây là nước duy nhất giữ được thế cân bằng.');
    return out;
  }
  const move = pos.parseMove(uci);
  pos.makeMove(move);
  const next = pos.fen();
  if (judged.kind === 'miss') out.push(`${cap(them)} vừa đi sai nhưng ${us} chưa tận dụng được.`);
  // Vì sao dở: nước đáp trả tốt nhất của bên kia làm được gì.
  else if (after.best) {
    const reply = uciLineToSan(next, [after.best])[0];
    const punish = lineTactics(next, after.pv?.length ? after.pv : [after.best])[0];
    if (mateFor(after.score, side ^ 1)) out.push(`${cap(them)} có thể ép chiếu hết trong ${after.score.mate} nước, bắt đầu bằng ${reply}.`);
    else if (punish) out.push(`${cap(them)} đáp ${reply}: ${THEMES[punish.type].toLowerCase()}, ${punish.text}.`);
    else {
      const aim = describeMove(next, after.best).slice(0, 2).join(' và ');
      out.push(aim ? `${cap(them)} đáp ${reply} để ${aim}, và thế của ${us} kém đi.` : `${cap(them)} đáp ${reply} và thế của ${us} kém đi.`);
    }
  }
  // Bỏ lỡ gì.
  if (before.best && before.best !== uci) {
    const better = uciLineToSan(fen, [before.best])[0];
    const missed = lineTactics(fen, before.pv?.length ? before.pv : [before.best])[0];
    if (mateFor(before.score, side) && !mateFor(after.score, side)) out.push(`${cap(us)} bỏ lỡ chiếu hết trong ${before.score.mate} nước, bắt đầu bằng ${better}.`);
    else if (missed && winFor(before.score, colorOf(side)) > 55) out.push(`Nên đi ${better}: ${THEMES[missed.type].toLowerCase()}, ${missed.text}.`);
    else {
      const why = describeMove(fen, before.best);
      out.push(`Nên đi ${better}${why.length ? ` để ${why.slice(0, 2).join(' và ')}` : ''}.`);
    }
  }
  const rule = principle(new Position(fen), uci, history);
  if (rule) out.push(rule);
  return out;
}

// Chủ đề cần luyện rút ra từ một nước sai: đòn đã bỏ lỡ và đòn đã dính.
export function themesOfMistake({ fen, uci, before, after }) {
  const side = new Position(fen).side, out = [];
  if (before.best && winFor(before.score, colorOf(side)) > 55) out.push(lineTactics(fen, before.pv ?? [before.best])[0]?.type);
  if (after.best) {
    const pos = new Position(fen);
    pos.makeMove(pos.parseMove(uci));
    out.push(lineTactics(pos.fen(), after.pv ?? [after.best])[0]?.type);
  }
  return [...new Set(out.filter(Boolean))];
}

// Việc nên làm ở thế hiện tại cho bên `side`, dựa trên đặc điểm bàn cờ.
export function planFor(fen, side = new Position(fen).side) {
  const pos = new Position(fen), foe = side ^ 1, c = side << 3, home = homeRank(side), phase = phaseOf(pos);
  const tips = [];
  if (phase === 'opening') {
    const idle = [[2, 1, 'mã'], [2, 6, 'mã'], [3, 2, 'tượng'], [3, 5, 'tượng']].filter(([type, f]) => has(pos, type | c, f, home));
    if (idle.length) tips.push(`Còn ${idle.length} quân nhẹ chưa ra trận, hãy phát triển ${idle[0][2]} trước.`);
    const rights = pos.castle & (side ? 12 : 3);
    if (rights && idle.length <= 2) tips.push('Nên nhập thành sớm.');
    if (!tips.length) tips.push('Quân đã ra gần đủ: nối hai xe và tìm nước đột phá ở trung tâm.');
  } else if (phase === 'middlegame') {
    const passed = squares(pos).find((s) => pos.sq[s] === (1 | c) && isPassed(pos, s, side) && (side ? 7 - (s >> 4) : s >> 4) >= 3);
    const open = [0, 1, 2, 3, 4, 5, 6, 7].find((f) => !fileHasPawn(pos, f, side) && !fileHasPawn(pos, f, foe)
      && squares(pos).some((s) => pos.sq[s] === (4 | c)) && !squares(pos).some((s) => pos.sq[s] === (4 | c) && (s & 7) === f));
    if (open !== undefined) tips.push(`Cột ${'abcdefgh'[open]} đang mở, hãy đưa xe vào.`);
    if (passed !== undefined) tips.push(`Bạn có tốt thông ở ${nameOf(passed)}: bảo vệ và đẩy nó khi có thể.`);
    const count = (who) => squares(pos).reduce((n, s) => n + ((pos.sq[s] >> 3) === who ? VAL[pos.sq[s] & 7] : 0), 0);
    const lead = count(side) - count(foe);
    if (lead >= 2) tips.push('Bạn hơn quân: đổi bớt quân (không đổi tốt) để dễ thắng.');
    else if (lead <= -2) tips.push('Bạn kém quân: giữ quân lại, tạo phức tạp, đổi tốt thay vì đổi quân.');
    if (!tips.length) tips.push('Tìm quân đang đứng kém nhất của bạn và đưa nó đến ô tốt hơn.');
  } else {
    const king = pos.kingSq[side];
    const central = Math.max(Math.abs((king & 7) - 3.5), Math.abs((king >> 4) - 3.5)) < 2;
    const passed = squares(pos).find((s) => pos.sq[s] === (1 | c) && isPassed(pos, s, side));
    if (!central) tips.push('Tàn cuộc: đưa vua ra trung tâm, vua lúc này là quân chiến đấu.');
    if (passed !== undefined) tips.push(`Đẩy tốt thông ${nameOf(passed)}, có vua hoặc xe đứng sau hỗ trợ.`);
    if (!tips.length) tips.push('Tạo tốt thông và cắt đường vua đối phương.');
  }
  return tips.slice(0, 2);
}
