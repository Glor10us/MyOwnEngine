// Nội dung khung huấn luyện viên cho từng tình huống: đang đấu, xem lại, học bài, giải đố.
import { formatScore, winFor } from '../src/analysis.js';
import { explainMove, describeMove, planFor } from '../src/coach.js';
import { fenAt, moverOf } from '../src/review.js';
import { THEMES, lineTactics, tacticsIn } from '../src/tactics.js';

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const memo = new Map();
const remember = (key, make) => {
  if (!memo.has(key)) {
    if (memo.size > 500) memo.clear();
    memo.set(key, make());
  }
  return memo.get(key);
};

const SAYS = {
  brilliant: 'là nước thiên tài!', great: 'là nước tuyệt vời', book: 'là nước theo sách', best: 'là nước tốt nhất', excellent: 'là nước xuất sắc', good: 'là nước tốt',
  forced: 'là nước bắt buộc', inaccuracy: 'là nước thiếu chính xác', mistake: 'là một sai lầm', miss: 'bỏ lỡ cơ hội', blunder: 'là sai lầm nghiêm trọng',
};
const verdict = (san, kind) => `${san} ${SAYS[kind]}`;

// Cách gọi bên vừa đi và bên kia, tùy người xem cầm quân nào.
export function callNames({ viewer }, mover) {
  if (!viewer) return mover === 'w' ? { us: 'Trắng', them: 'Đen' } : { us: 'Đen', them: 'Trắng' };
  return mover === viewer ? { us: 'bạn', them: 'đối phương' } : { us: 'đối phương', them: 'bạn' };
}

// Lời giải thích cho nước thứ k của ván (cần đánh giá trước và sau).
function explain(state, k) {
  const { game, evals, judged } = state;
  const fen = fenAt(game, k), uci = game.moves[k].uci, before = evals[k], after = evals[k + 1], names = callNames(state, moverOf(game, k));
  return remember(`${fen}|${uci}|${judged[k].kind}|${before.best}|${after.best}|${after.depth}|${names.us}`, () =>
    explainMove({ fen, uci, before, after, judged: judged[k], history: game.moves.slice(0, k).map((m) => m.uci), ...names }));
}

const purpose = (fen, uci) => remember(`p|${fen}|${uci}`, () => {
  const list = describeMove(fen, uci);
  return list.length ? `${cap(list.join(', '))}.` : '';
});

// Đòn mà bên sắp đi có thể thực hiện, theo biến chính của engine.
export function opportunity(fen, current) {
  if (!current?.best || !current.pv?.length || winFor(current.score, fen.split(' ')[1]) < 60) return null;
  return remember(`o|${fen}|${current.pv.slice(0, 3).join()}`, () => lineTactics(fen, current.pv)[0] ?? null);
}

function playView({ state, play, fen, coachOn, current }) {
  const { game, judged } = state, n = game.moves.length;
  const both = state.play.color === 'both', turn = play.turn();
  const mine = both || turn === state.play.color;
  const chip = play.thinking() ? 'Máy đang nghĩ…' : both ? (turn === 'w' ? 'Lượt Trắng' : 'Lượt Đen') : mine ? 'Lượt của bạn' : 'Chờ đối thủ';
  const lines = [];
  const lesson = state.play.lesson;
  if (state.ply < n) {
    const k = state.ply - 1, kind = coachOn ? judged[k]?.kind : null;
    return { kind, title: k < 0 ? 'Thế ban đầu' : kind ? verdict(game.moves[k].san, kind) : game.moves[k].san, chip: 'Nước cũ',
      lines: [...(kind ? explain(state, k) : []), ['last', 'Bấm nút tua tới cuối để về thế hiện tại.']] };
  }
  if (!coachOn) return { title: mine ? 'Đến lượt bạn' : 'Đang chờ đối thủ đi…', chip, lines: [] };

  const last = both || !mine ? n - 1 : n - 2;
  let kind = null, title = mine ? 'Đến lượt bạn' : 'Để xem đối thủ đáp thế nào…';
  if (last >= 0 && judged[last]) {
    kind = judged[last].kind;
    title = verdict(game.moves[last].san, kind);
    lines.push(...explain(state, last));
  } else if (lesson && n < 2) {
    title = lesson.name;
    lines.push(lesson.text, lesson.goal === 'win' ? 'Mục tiêu: thắng.' : `Mục tiêu: giữ hòa${lesson.hold ? ` qua ${lesson.hold} nước` : ''}.`);
  }
  if (mine) {
    const side = turn === 'w' ? 0 : 1;
    if (!both && ['mistake', 'miss', 'blunder'].includes(judged[n - 1]?.kind)) lines.push(['bolt', 'Đối thủ vừa đi sai! Hãy tìm cách trừng phạt.']);
    const threat = tacticsIn(fen).find((t) => t.by !== side && t.weight >= 200 && t.type !== 'pin');
    const chance = opportunity(fen, current);
    if (threat) lines.push(['warning', `Cẩn thận: ${threat.text}.`]);
    if (chance) lines.push(['sparkle', `Bạn đang có đòn: ${THEMES[chance.type].toLowerCase()}. Thử tìm, hoặc bấm bóng đèn.`]);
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
    const title = d.revealed ? 'Đây là lời giải' : d.mistakes ? 'Xong! Thử lại để đi đúng hết nhé.' : 'Xuất sắc, đúng hết!';
    return { kind: d.revealed ? null : 'best', title, chip: d.scoreText ?? '', lines: [move?.note ?? '', d.doneText ?? ''] };
  }
  const side = d.side === 'w' ? 'Trắng' : 'Đen';
  if (d.wrong) {
    const tip = d.kind === 'puzzle' ? 'Tìm nước mạnh hơn: xem hết các nước chiếu, ăn quân và dọa.'
      : 'Nước này không thuộc biến đang học. Nhớ lại ý tưởng của khai cuộc, hoặc bấm bóng đèn.';
    return { kind: 'mistake', title: `${d.wrong} chưa đúng`, chip: d.scoreText ?? '', lines: [tip] };
  }
  if (!drill.canMove()) return { title: played || d.title, chip: d.scoreText ?? '', lines: [move?.note ?? ''] };
  if (d.kind === 'puzzle') return { mood: d.found ? 'happy' : 'think', side: d.side, title: d.prompt ?? `${side} đi, tìm nước tốt nhất`, chip: d.scoreText ?? '', lines: [d.found ? 'Đúng rồi, tiếp tục!' : d.idea ?? ''] };
  return { side: d.side, title: k >= 0 ? `Đối phương đi ${played}` : `Bạn cầm ${side}`, chip: `${state.ply}/${d.full.length}`, lines: [move?.note ?? '', 'Nước tiếp theo của bạn là gì?'] };
}

function reviewView({ state, fen, current, judged, pos }) {
  const chip = current ? formatScore(current.score) : '';
  if (state.line && state.branch.length) {
    return { kind: 'best', title: 'Nước tốt nhất', chip, lines: [purpose(state.line.fen, state.line.moves[0]), state.branch.length < state.line.moves.length ? 'Bấm → để xem tiếp biến của máy.' : ''] };
  }
  if (judged) {
    const k = state.ply - 1;
    return { kind: judged.kind, title: verdict(state.game.moves[k].san, judged.kind), chip, lines: [...explain(state, k), state.game.moves[k].note ?? ''] };
  }
  const lines = [];
  let title;
  if (state.play && state.ply === state.game.moves.length && !state.branch.length) {
    return { mood: 'happy', title: state.play.lesson ? 'Bài luyện đã xong' : 'Ván đấu đã xong', chip: '', lines: [state.play.lesson ? 'Bấm “Xem lại” để hiểu từng nước vừa đi.' : 'Bấm “Xem lại ván” để biết nước nào hay, nước nào sai và nên đi thế nào.'] };
  }
  if (state.branch.length) title = 'Đang đi thử';
  else if (state.lesson) { title = state.lesson.name; lines.push(...state.lesson.text); }
  else if (!state.game?.moves.length) title = 'Bàn phân tích: đi thử tự do';
  else title = state.ply ? state.game.moves[state.ply - 1].san : 'Thế ban đầu';
  const over = !pos.legalMoves().length;
  if (over) lines.push(pos.inCheck() ? 'Chiếu hết.' : 'Hòa: hết nước đi.');
  else if (!state.lesson || state.branch.length) {
    const note = state.ply && !state.branch.length ? state.game.moves[state.ply - 1].note : '';
    if (note) lines.push(note);
    if (state.free || state.branch.length) lines.push(...planFor(fen));
    else if (!state.ply && state.evals.length) lines.push('Bấm → để xem từng nước. Bấm “Điểm nhấn” để nhảy tới chỗ đáng chú ý.');
  }
  return { title, chip, lines };
}

// Trả về { kind, title, chip, lines, mood, side } để panel.js vẽ ra. Mỗi dòng là một câu, hoặc [biểu tượng, câu].
// side: bên cần nhắc tới, hiện thành hình vua cạnh tiêu đề.
// mood: nét mặt của cú khi không đi theo loại nước, xem art.js.
export function coachView(ctx) {
  if (ctx.state.drill && !ctx.state.branch.length) return drillView(ctx);
  if (ctx.state.play && !ctx.state.play.result) return playView(ctx);
  return reviewView(ctx);
}
