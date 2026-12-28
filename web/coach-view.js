// Nội dung khung huấn luyện viên cho từng tình huống: đang đấu, xem lại, học bài, giải đố.
import { CLASSES, formatScore, winPercent } from '../src/analysis.js';
import { explainMove, describeMove, planFor } from '../src/coach.js';
import { THEMES, lineTactics, tacticsIn } from '../src/tactics.js';
import { uciLineToSan } from '../src/pgn.js';

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const memo = new Map();
const remember = (key, make) => {
  if (!memo.has(key)) {
    if (memo.size > 500) memo.clear();
    memo.set(key, make());
  }
  return memo.get(key);
};

export const fenAt = (game, i) => (i ? game.moves[i - 1].fen : game.startFen);

// Lời giải thích cho nước thứ k của ván (cần đánh giá trước và sau).
export function explain(state, k) {
  const { game, evals, judged } = state;
  const fen = fenAt(game, k), uci = game.moves[k].uci, before = evals[k], after = evals[k + 1];
  return remember(`${fen}|${uci}|${judged[k].kind}|${before.best}|${after.best}|${after.depth}`, () =>
    explainMove({ fen, uci, before, after, judged: judged[k], history: game.moves.slice(0, k).map((m) => m.uci) }));
}

const purpose = (fen, uci) => remember(`p|${fen}|${uci}`, () => {
  const list = describeMove(fen, uci);
  return list.length ? `${cap(list.join(', '))}.` : '';
});

// Đòn mà bên sắp đi có thể thực hiện, theo biến chính của engine.
export function opportunity(fen, current) {
  if (!current?.best || !current.pv?.length) return null;
  const white = winPercent(current.score);
  if ((fen.split(' ')[1] === 'w' ? white : 100 - white) < 60) return null;
  return remember(`o|${fen}|${current.pv.slice(0, 3).join()}`, () => lineTactics(fen, current.pv)[0] ?? null);
}

function playView({ state, play, fen, coachOn, current }) {
  const { game, judged } = state, n = game.moves.length;
  const both = state.play.color === 'both', turn = play.turn();
  const mine = both || turn === state.play.color;
  const chip = play.thinking() ? 'Máy đang nghĩ…' : both ? (turn === 'w' ? 'Lượt Trắng' : 'Lượt Đen') : 'Lượt của bạn';
  const lines = [];
  const lesson = state.play.lesson;
  if (state.ply < n) {
    const k = state.ply - 1;
    return { kind: judged[k]?.kind, title: k >= 0 ? game.moves[k].san : 'Thế ban đầu', chip: 'Xem lại',
      lines: [...(judged[k] && coachOn ? explain(state, k) : []), 'Bấm ⏭ để về thế hiện tại.'] };
  }
  if (!coachOn) return { title: mine ? 'Đến lượt bạn' : 'Chờ đối thủ', chip, lines: [] };

  const last = both ? n - 1 : mine ? n - 2 : n - 1;
  let kind = null, title = mine ? 'Đến lượt bạn' : 'Để xem đối thủ đáp thế nào…';
  if (last >= 0 && judged[last]) {
    kind = judged[last].kind;
    title = `${game.moves[last].san} · ${CLASSES[kind].label}`;
    lines.push(...explain(state, last));
  } else if (lesson && n < 2) {
    title = lesson.name;
    lines.push(lesson.text, lesson.goal === 'win' ? 'Mục tiêu: thắng.' : `Mục tiêu: giữ hòa${lesson.hold ? ` qua ${lesson.hold} nước` : ''}.`);
  }
  if (mine) {
    const side = turn === 'w' ? 0 : 1;
    if (!both && ['mistake', 'blunder'].includes(judged[n - 1]?.kind)) lines.push('⚡ Đối thủ vừa đi sai! Hãy tìm cách trừng phạt.');
    const threat = tacticsIn(fen).find((t) => t.by !== side && t.weight >= 200 && t.type !== 'pin');
    const chance = opportunity(fen, current);
    if (threat) lines.push(`⚠ Cẩn thận: ${threat.text}.`);
    if (chance) lines.push(`✨ Bạn đang có đòn: ${THEMES[chance.type].toLowerCase()}. Thử tìm, hoặc bấm bóng đèn.`);
    if (!threat && !chance && !lesson) lines.push(`Kế hoạch: ${planFor(fen, side)[0]}`);
  }
  return { kind, title, chip, lines };
}

function drillView({ state, drill, fen }) {
  const d = state.drill, k = state.ply - 1, move = state.game.moves[k];
  const played = move ? `${move.san}` : '';
  if (d.mode === 'study') {
    if (k < 0) return { title: d.title, chip: 'Bài học', lines: [d.idea ?? '', 'Bấm → để đi từng nước, rồi bấm “Luyện tập” để tự đi lại.'] };
    const why = purpose(fenAt(state.game, k), move.uci);
    const lines = [move.note, move.note ? '' : why];
    if (state.ply === state.game.moves.length) lines.push(...(d.kind === 'line' && !d.over ? planFor(fen, d.side === 'w' ? 0 : 1).map((t) => `Tiếp theo: ${t}`) : []), 'Hết biến. Giờ thử “Luyện tập” nhé.');
    return { title: played, chip: `${state.ply}/${state.game.moves.length}`, lines };
  }
  if (d.done) {
    return { kind: 'best', title: d.mistakes ? 'Xong! Thử lại để đi đúng hết nhé.' : 'Xuất sắc, đúng hết!', chip: d.scoreText ?? '', lines: [move?.note ?? '', d.doneText ?? ''] };
  }
  const side = d.side === 'w' ? 'Trắng' : 'Đen';
  if (d.wrong) {
    const tip = d.kind === 'puzzle' ? 'Chưa đúng. Tìm nước mạnh hơn: xem hết các nước chiếu, ăn quân và dọa.'
      : 'Nước này không thuộc biến đang học. Nhớ lại ý tưởng của khai cuộc, hoặc bấm bóng đèn.';
    return { kind: 'mistake', title: `${d.wrong} chưa đúng`, chip: d.scoreText ?? '', lines: [tip] };
  }
  if (!drill.canMove()) return { title: played || d.title, chip: d.scoreText ?? '', lines: [move?.note ?? ''] };
  if (d.kind === 'puzzle') return { title: `${side} đi và thắng`, chip: d.scoreText ?? '', lines: [k >= 0 ? 'Đúng rồi, tiếp tục!' : d.idea ?? 'Tìm nước tốt nhất.'] };
  return { title: k >= 0 ? `Đối phương đi ${played}` : `Bạn cầm ${side}`, chip: `${state.ply}/${d.full.length}`, lines: [move?.note ?? '', 'Nước tiếp theo của bạn là gì?'] };
}

function reviewView({ state, fen, current, judged, pos }) {
  const chip = current ? formatScore(current.score) : '';
  const lines = [];
  const mainLine = () => {
    if (!current) return state.analyzing ? '' : 'Đang tính…';
    if (!current.best) return current.score.mate === 0 ? 'Chiếu hết.' : 'Hòa: hết nước đi.';
    return `Biến chính: ${uciLineToSan(fen, current.pv.slice(0, 8)).join(' ')} (độ sâu ${current.depth})`;
  };
  if (judged) {
    const k = state.ply - 1;
    lines.push(...explain(state, k));
    if (state.game.moves[k].note) lines.push(state.game.moves[k].note);
    if (state.hint || !current?.best) lines.push(mainLine());
    return { kind: judged.kind, title: `${state.game.moves[k].san} · ${CLASSES[judged.kind].label}`, chip, lines };
  }
  let title;
  if (state.branch.length) title = 'Đang đi thử';
  else if (state.lesson) { title = state.lesson.name; lines.push(...state.lesson.text); }
  else if (state.analyzing) title = 'Đang xem lại ván…';
  else if (!state.game?.moves.length) title = 'Bàn phân tích: đi thử tự do.';
  else if (!state.evals.length) title = 'Bấm “Bắt đầu xem lại” để mình giảng từng nước.';
  else title = state.ply ? 'Đang xem thế cờ' : 'Cùng xem lại ván này nào.';
  if (!state.lesson || state.branch.length) lines.push(mainLine());
  if (state.branch.length || (state.game && !state.game.moves.length && !state.lesson)) lines.push(...(pos.legalMoves().length ? planFor(fen) : []));
  return { title, chip, lines };
}

// Trả về { kind, title, chip, lines } để app.js vẽ ra.
export function coachView(ctx) {
  if (ctx.state.drill && !ctx.state.branch.length) return drillView(ctx);
  if (ctx.state.play && !ctx.state.play.result) return playView(ctx);
  const { state, resultText } = ctx;
  if (resultText && !state.branch.length && state.ply === state.game.moves.length) {
    return { title: resultText, chip: '', lines: ['Bấm “Xem lại ván” để coach chỉ ra từng chỗ hay, chỗ sai.'] };
  }
  return reviewView(ctx);
}
