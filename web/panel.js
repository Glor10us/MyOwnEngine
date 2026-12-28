// Khung bên phải khi đang ở bàn cờ: huấn luyện viên, khai cuộc, đòn chiến thuật, các nút, và bảng kết quả ván.
import { CLASSES, isBad } from '../src/analysis.js';
import { START_FEN } from '../src/board.js';
import { openingOf } from '../src/opening-book.js';
import { uciLineToSan } from '../src/pgn.js';
import { THEMES } from '../src/tactics.js';
import { art, moodOf, owl } from './art.js';
import { coachView, opportunity } from './coach-view.js';
import { prefs } from './prefs.js';
import { profile } from './store.js';
import { $, button, el, glyph, icon, inline, pieceImg } from './ui.js';

const TITLES = { over: 'Kết thúc ván', review: 'Xem lại ván', free: 'Bàn phân tích' };

export function lessonPassed({ lesson, result, color }) {
  return result.score === (color === 'w' ? '1-0' : '0-1') || (lesson.goal === 'draw' && result.score === '1/2-1/2');
}

// Vẽ lại một nhóm nút chỉ khi nó đổi, để không làm mất tiêu điểm bàn phím.
const drawn = new Map();
function fill(id, buttons) {
  const list = buttons.filter(Boolean), key = list.map((b) => `${b.dataset.glyph}|${b.textContent}|${b.className}|${b.disabled}`).join('¦');
  const node = $(id);
  node.hidden = !list.length;
  if (drawn.get(id) === key && node.childElementCount === list.length) {
    list.forEach((b, i) => { node.children[i].onclick = b.onclick; });
    return;
  }
  drawn.set(id, key);
  node.replaceChildren(...list);
}

// act: các hành động, xem app.js.
export function createPanel({ state, play, drill, online, players, act }) {
  let openingMemo = { key: '' }, shownMood = '', shownResult = '';

  const off = (node, disabled) => Object.assign(node, { disabled });
  // Nút "đi tiếp": mũi tên nằm sau chữ.
  const forward = (text, onclick, className = 'primary') => button(text, onclick, `after ${className}`, 'right');
  const backToGame = (onclick) => button('Về ván', onclick, '', 'back');

  function title(mode) {
    if (mode === 'play') return state.play.lesson?.name ?? (state.play.remote ? 'Đấu với bạn' : state.play.level ? 'Đấu với máy' : 'Hai người cùng máy');
    if (mode === 'drill') return state.drill.title;
    if (mode === 'lesson') return state.lesson.name;
    return TITLES[mode];
  }

  function drawCoach({ pos, fen, current, judged }) {
    const { kind, title: head, chip, lines, mood, side } = coachView({ state, play, drill, pos, fen, current, judged, coachOn: prefs.coach });
    let face = mood ?? moodOf(kind);
    if (state.hint && !drill.practicing()) {
      const best = current?.best, theme = opportunity(fen, current);
      face = 'think';
      if (!best) lines.unshift('Đang tìm gợi ý…');
      else if (state.hint === 1) lines.unshift(['bulb', `Gợi ý: hãy nhìn quân ở ${best.slice(0, 2)}${theme ? `, có ${THEMES[theme.type].toLowerCase()}` : ''}. Bấm lần nữa để xem nước đi.`]);
      else lines.unshift(['bulb', `Gợi ý: ${uciLineToSan(fen, [best])[0]}${theme ? `. ${THEMES[theme.type]}: ${theme.text}` : ''}.`]);
    }
    if (face !== shownMood) $('coach-face').replaceChildren(owl(shownMood = face));
    $('verdict').replaceChildren(...(kind ? [icon(kind)] : side ? [pieceImg(side, 6)] : []), el('span', { textContent: head }));
    $('chip').replaceChildren(...inline(chip));
    $('line').replaceChildren(...lines.filter(Boolean).map((line) => (Array.isArray(line)
      ? el('p', { className: `tip ${line[0]}` }, glyph(line[0]), el('span', { textContent: line[1] })) : el('p', { textContent: line }))));
  }

  // Tên khai cuộc của ván; bấm “Học” để mở bài tương ứng.
  function drawOpening(mode, report) {
    const node = $('opening-name'), { game } = state, played = game?.moves.slice(0, report ? 40 : Math.max(1, state.ply)) ?? [];
    const key = `${game?.startFen}|${played.map((m) => m.uci).join('')}`;
    if (openingMemo.key !== key) openingMemo = { key, hit: played.length && game.startFen === START_FEN ? openingOf([START_FEN, ...played.map((m) => m.fen)]) : null };
    const { hit } = openingMemo;
    node.hidden = !hit || (mode === 'drill' && state.drill.kind === 'puzzle');
    if (node.hidden) return;
    node.replaceChildren(glyph('book'), el('span', {}, hit.eco && el('b', { textContent: `${hit.eco} ` }), hit.name));
    if (hit.id && mode !== 'play' && mode !== 'drill') node.append(button('Học', () => act.learnOpening(hit.id), 'small'));
  }

  function drawTactics(tactics, focus) {
    const list = $('tactics');
    list.hidden = !tactics.length;
    list.replaceChildren(...tactics.map((t, i) => el('li', { className: `${t.good ? 'good' : 'bad'} ${focus === i ? 'active' : ''}`, onclick: () => act.focusTactic(i) },
      glyph(t.good ? 'sword' : 'warning'), el('span', {}, el('b', { textContent: THEMES[t.type] }), ` ${t.text}`))));
  }

  const hint = () => button('Gợi ý', act.hint, state.hint ? 'active' : '', 'bulb');

  // Các nút ngay dưới lời huấn luyện viên.
  function coachButtons(mode, { judged }) {
    const d = state.drill;
    if (mode === 'drill' && !state.branch.length) {
      if (d.kind === 'puzzle') {
        if (d.race) return [button('Dừng lượt đua', d.stop, '', 'flag')];
        if (d.done) return [d.next && forward('Câu tiếp', d.next), d.mistakes > 0 && button('Làm lại', () => drill.restart('practice'), '', 'redo'), button('Phân tích', act.analyzeDrill, '', 'search'), d.exit && backToGame(d.exit)];
        return [off(hint(), !drill.canMove()), off(button('Xem lời giải', () => drill.reveal(), '', 'eye'), d.revealed), d.exit && backToGame(d.exit)];
      }
      if (d.mode === 'study') return [button('Luyện tập', () => drill.restart('practice'), 'primary', 'target'), d.next && forward('Bài tiếp', d.next, '')];
      if (d.done) return [d.next && forward('Bài tiếp', d.next), button('Làm lại', () => drill.restart('practice'), '', 'redo')];
      return [off(hint(), !drill.canMove()), button('Xem bài', () => drill.restart('study'), '', 'book')];
    }
    if (mode === 'lesson' && !state.branch.length) {
      const { next, practice, tasks } = state.lesson;
      return [practice && button(`Làm bài tập (${tasks.length})`, practice, 'primary', 'target'), next && forward('Bài tiếp', next, practice ? '' : 'primary')];
    }
    if (mode === 'over' && state.branch.length) return [backToGame(act.backToGame)];
    if (mode === 'review' || mode === 'free' || mode === 'lesson' || mode === 'drill') {
      if (state.branch.length) return [backToGame(act.backToGame), mode === 'free' && button('Đặt làm biến chính', act.promoteBranch, '', 'check')];
      const k = state.ply - 1, better = judged && !['best', 'book', 'forced', 'brilliant', 'great'].includes(judged.kind) && state.evals[k]?.best;
      const moment = state.report?.moments.find((m) => m + 1 > state.ply);
      return [
        better && button('Nước tốt nhất', act.showBest, '', 'star'),
        better && isBad(judged.kind) && (!state.viewer || act.moverAt(k) === state.viewer) && button('Thử lại', act.retry, '', 'target'),
        mode === 'review' && moment !== undefined && button('Điểm nhấn', () => act.go(moment + 1), 'after primary', 'fast'),
      ];
    }
    return [];
  }

  // Hàng nút dưới cùng, tùy việc đang làm.
  function gameButtons(mode, { pos }) {
    if (mode === 'play') {
      const { remote, color } = state.play;
      return [
        !remote && off(button('Đi lại', act.takeback, '', 'undo'), !play.takebackCount()), !remote && off(hint(), !play.canMove()),
        color !== 'both' && !state.play.lesson && off(button('Cầu hòa', act.offerDraw, '', 'handshake'), state.game.moves.length < 2), button('Đầu hàng', act.resign, '', 'flag'),
      ];
    }
    if (mode === 'over') {
      if (state.play.lesson) return [state.play.lesson.next && lessonPassed(state.play) && forward('Bài tiếp', state.play.lesson.next), button('Thử lại', act.rematch, '', 'redo'), button('Xem lại', act.review, '', 'search')];
      return [button('Xem lại ván', act.review, 'primary', 'search'), button('Đấu lại', act.rematch, '', 'redo'), button('Ván mới', act.newGame, '', 'plus')];
    }
    if (mode === 'drill') return [];
    const live = pos.legalMoves().length > 0;
    return [live && button('Đấu từ thế này', act.playHere, '', 'sword'), mode === 'free' && button('Xếp thế cờ', act.editHere, '', 'edit'), mode === 'review' && button('Ván khác', act.pickGame, '', 'folder')];
  }

  // ---------- Bảng kết quả ----------

  function resultTitle({ result, color, lesson }) {
    if (lesson) return lessonPassed(state.play) ? 'Đạt!' : 'Chưa đạt, thử lại nhé';
    if (result.score === '1/2-1/2') return 'Hòa';
    const winner = result.score === '1-0' ? 'w' : 'b';
    if (color === 'both') return winner === 'w' ? 'Trắng thắng!' : 'Đen thắng!';
    return winner === color ? 'Bạn thắng!' : 'Bạn thua';
  }

  const PAPER = ['#ffcb47', '#ff9d42', '#8ccb45', '#5fb2f0', '#f0605a', '#b195f2'];
  const confetti = () => el('div', { className: 'confetti', ariaHidden: 'true' }, ...Array.from({ length: 26 }, (_, i) => {
    const bit = el('i');
    bit.style.cssText = `left:${(i * 37) % 100}%;background:${PAPER[i % 6]};animation-delay:${(i % 9) * 0.11}s;animation-duration:${1.9 + (i % 5) * 0.32}s;--turn:${(i % 2 ? 1 : -1) * (240 + (i % 4) * 130)}deg`;
    return bit;
  }));

  function drawResult() {
    const box = $('result'), show = !!state.play?.result && state.play.showResult && state.view === 'board';
    if (box.hidden !== show && !show) return;
    box.hidden = !show;
    if (!show) { shownResult = ''; return; }
    const { result, color, lesson, delta, helped, remote } = state.play, { headers } = state.game, points = { '1-0': ['1', '0'], '0-1': ['0', '1'] }[result.score] ?? ['½', '½'];
    const passed = lesson && lessonPassed(state.play), won = passed || (color !== 'both' && !lesson && result.score === (color === 'w' ? '1-0' : '0-1'));
    // Chất lượng nước đi của bạn, nếu huấn luyện viên đã chấm.
    const mine = color === 'both' ? [] : state.judged.filter((j, k) => j && act.moverAt(k) === color), count = (kind) => mine.filter((j) => j.kind === kind).length;
    const kinds = ['brilliant', 'great', 'best', 'mistake', 'miss', 'blunder'].filter(count);
    // Chỉ dựng lại khi có gì đổi, để hiệu ứng không chạy lại từ đầu.
    const key = JSON.stringify([state.game.headers, result, delta, kinds.map(count), state.faces]);
    if (key === shownResult) return;
    shownResult = key;
    const side = (c, i) => el('div', { className: points[i] === '1' ? 'winner' : '' }, points[i] === '1' && glyph('crown'), players.faceOf(c, 'large'), el('b', { textContent: headers[c === 'w' ? 'White' : 'Black'] || (c === 'w' ? 'Trắng' : 'Đen') }));
    const close = button('', () => { state.play.showResult = false; act.render(); }, 'ghost close', 'close');
    close.ariaLabel = 'Đóng';
    const lost = !won && color !== 'both' && result.score !== '1/2-1/2';
    box.className = won ? 'won' : '';
    box.replaceChildren(...[
      won && confetti(),
      el('div', { className: 'result-head' }, won ? art(lesson ? 'medal' : 'trophy') : owl(lost || lesson ? 'worry' : 'calm'), el('h2', { textContent: resultTitle(state.play) }), el('p', { textContent: result.reason[0].toUpperCase() + result.reason.slice(1) })),
      close,
      !lesson && el('div', { className: 'versus' }, side('w', 0), el('strong', { textContent: points.join(' – ') }), side('b', 1)),
      delta != null && el('p', { className: 'rating' }, 'Điểm đấu máy: ', el('b', { textContent: profile.rating }), el('span', { className: delta >= 0 ? 'up' : 'down', textContent: `${delta >= 0 ? '+' : ''}${delta}` })),
      delta == null && helped && !remote && el('p', { className: 'muted', textContent: 'Có đi lại hoặc xem gợi ý nên ván này không tính điểm.' }),
      kinds.length > 0 && el('div', { className: 'counts' }, ...kinds.map((kind) => el('span', { title: CLASSES[kind].label }, icon(kind), String(count(kind))))),
      el('div', { className: 'result-actions' }, ...gameButtons('over', {}).filter(Boolean)),
    ].filter(Boolean));
  }

  return {
    drawResult,
    // view: { mode, pos, fen, current, judged, tactics, focus }
    draw(view) {
      const { mode } = view, report = mode === 'review' && state.tab === 'report', racing = !!state.drill?.race;
      $('title').textContent = title(mode);
      $('race').hidden = !racing;
      $('review-tabs').hidden = mode !== 'review';
      for (const tab of $('review-tabs').children) tab.classList.toggle('active', tab.dataset.tab === state.tab);
      $('report').hidden = !report;
      const quiet = mode === 'play' && state.play.remote;
      $('coach').hidden = report || quiet;
      if (!$('coach').hidden) drawCoach(view);
      $('busy').hidden = !state.analyzing || report;
      if (state.analyzing) $('busy').value = state.analyzing.done;
      fill('coach-actions', report ? [] : coachButtons(mode, view));
      fill('game-actions', report ? [] : gameButtons(mode, view));
      drawOpening(mode, report);
      drawTactics(report ? [] : view.tactics, view.focus);
      const analysing = ['review', 'free', 'lesson'].includes(mode) || (mode === 'drill' && state.branch.length > 0);
      $('engine-lines').hidden = !analysing || report || !prefs.lines || !view.pos.legalMoves().length;
      $('moves').hidden = report || racing || (mode === 'lesson' && !state.branch.length);
      $('graph').toggleAttribute('hidden', !(mode === 'review' || mode === 'free') || !state.evals.filter(Boolean).length || !state.game.moves.length);
      online.draw();
      drawResult();
    },
  };
}
