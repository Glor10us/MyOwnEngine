// Khung bên phải khi đang ở bàn cờ: huấn luyện viên, khai cuộc, đòn chiến thuật, các nút, và bảng kết quả ván.
import { CLASSES, isBad } from '../src/analysis.js';
import { START_FEN } from '../src/board.js';
import { openingOf } from '../src/opening-book.js';
import { uciLineToSan } from '../src/pgn.js';
import { THEMES } from '../src/tactics.js';
import { coachView, opportunity } from './coach-view.js';
import { prefs } from './prefs.js';
import { profile } from './store.js';
import { $, button, el, icon } from './ui.js';

const LAMP = 'M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2zM8.500 18.500h7V20h-7zm1.500 2.500h4v1.500h-4z';
const TITLES = { over: 'Kết thúc ván', review: 'Xem lại ván', free: 'Bàn phân tích' };

export function lessonPassed({ lesson, result, color }) {
  return result.score === (color === 'w' ? '1-0' : '0-1') || (lesson.goal === 'draw' && result.score === '1/2-1/2');
}

// Vẽ lại một nhóm nút chỉ khi nó đổi, để không làm mất tiêu điểm bàn phím.
const drawn = new Map();
function fill(id, buttons) {
  const list = buttons.filter(Boolean), key = list.map((b) => `${b.textContent}|${b.className}|${b.disabled}`).join('¦');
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
  let openingMemo = { key: '' };

  const off = (node, disabled) => Object.assign(node, { disabled });
  const withIcon = (kind, text, onclick, className) => { const b = button(text, onclick, className); b.prepend(icon(kind)); return b; };

  function title(mode) {
    if (mode === 'play') return state.play.lesson?.name ?? (state.play.remote ? 'Đấu với bạn' : state.play.level ? 'Đấu với máy' : 'Hai người cùng máy');
    if (mode === 'drill') return state.drill.title;
    if (mode === 'lesson') return state.lesson.name;
    return TITLES[mode];
  }

  function drawCoach({ pos, fen, current, judged }) {
    const { kind, title: head, chip, lines } = coachView({ state, play, drill, pos, fen, current, judged, coachOn: prefs.coach });
    if (state.hint && !drill.practicing()) {
      const best = current?.best, theme = opportunity(fen, current);
      if (!best) lines.unshift('Đang tìm gợi ý…');
      else if (state.hint === 1) lines.unshift(`Gợi ý: hãy nhìn quân ở ${best.slice(0, 2)}${theme ? `, có ${THEMES[theme.type].toLowerCase()}` : ''}. Bấm lần nữa để xem nước đi.`);
      else lines.unshift(`Gợi ý: ${uciLineToSan(fen, [best])[0]}${theme ? `. ${THEMES[theme.type]}: ${theme.text}` : ''}.`);
    }
    $('verdict').replaceChildren(...(kind ? [icon(kind)] : []), head);
    $('chip').textContent = chip ?? '';
    $('line').replaceChildren(...lines.filter(Boolean).map((text) => el('p', { textContent: text })));
  }

  // Tên khai cuộc của ván; bấm “Học” để mở bài tương ứng.
  function drawOpening(mode) {
    const node = $('opening-name'), { game } = state, played = game?.moves.slice(0, Math.max(1, state.ply)) ?? [];
    const key = `${game?.startFen}|${played.map((m) => m.uci).join('')}`;
    if (openingMemo.key !== key) openingMemo = { key, hit: played.length && game.startFen === START_FEN ? openingOf([START_FEN, ...played.map((m) => m.fen)]) : null };
    const { hit } = openingMemo;
    node.hidden = !hit || (mode === 'drill' && state.drill.kind === 'puzzle');
    if (node.hidden) return;
    node.replaceChildren('📖 ', hit.eco ? el('b', { textContent: `${hit.eco} ` }) : '', hit.name);
    if (hit.id && mode !== 'play' && mode !== 'drill') node.append(' ', button('Học', () => act.learnOpening(hit.id)));
  }

  function drawTactics(tactics, focus) {
    const list = $('tactics');
    list.hidden = !tactics.length;
    list.replaceChildren(...tactics.map((t, i) => {
      const item = el('li', { className: `${t.good ? 'good' : 'bad'} ${focus === i ? 'active' : ''}`, onclick: () => act.focusTactic(i) }, el('b', { textContent: THEMES[t.type] }), ` ${t.text}`);
      return item;
    }));
  }

  const hint = () => {
    const b = button('Gợi ý', act.hint, state.hint ? 'active' : '');
    b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24"><path d="${LAMP}"/></svg>`);
    return b;
  };

  // Các nút ngay dưới lời huấn luyện viên.
  function coachButtons(mode, { judged }) {
    const d = state.drill;
    if (mode === 'drill' && !state.branch.length) {
      if (d.kind === 'puzzle') {
        if (d.race) return [];
        if (d.done) return [d.next && button('Câu tiếp →', d.next, 'primary'), d.mistakes > 0 && button('↻ Làm lại', () => drill.restart('practice')), button('🔍 Phân tích', act.analyzeDrill), d.exit && button('↩ Về ván', d.exit)];
        return [off(hint(), !drill.canMove()), off(button('👁 Xem lời giải', () => drill.reveal()), d.revealed), d.exit && button('↩ Về ván', d.exit)];
      }
      if (d.mode === 'study') return [button('🎯 Luyện tập', () => drill.restart('practice'), 'primary'), d.next && button('Bài tiếp →', d.next)];
      if (d.done) return [d.next && button('Bài tiếp →', d.next, 'primary'), button('↻ Làm lại', () => drill.restart('practice'))];
      return [off(hint(), !drill.canMove()), button('📖 Xem bài', () => drill.restart('study'))];
    }
    if (mode === 'lesson' && !state.branch.length) {
      const { next, practice, tasks } = state.lesson;
      return [practice && button(`🎯 Làm bài tập (${tasks.length})`, practice, 'primary'), next && button('Bài tiếp →', next, practice ? '' : 'primary')];
    }
    if (mode === 'over' && state.branch.length) return [button('↩ Về ván', act.backToGame)];
    if (mode === 'review' || mode === 'free' || mode === 'lesson' || mode === 'drill') {
      if (state.branch.length) return [button('↩ Về ván', act.backToGame), mode === 'free' && button('Đặt làm biến chính', act.promoteBranch)];
      const k = state.ply - 1, better = judged && !['best', 'book', 'forced', 'brilliant', 'great'].includes(judged.kind) && state.evals[k]?.best;
      const moment = state.report?.moments.find((m) => m + 1 > state.ply);
      return [
        better && withIcon('best', 'Nước tốt nhất', act.showBest),
        better && isBad(judged.kind) && (!state.viewer || act.moverAt(k) === state.viewer) && button('🎯 Thử lại', act.retry),
        mode === 'review' && moment !== undefined && button('Điểm nhấn ⏭', () => act.go(moment + 1), 'primary'),
      ];
    }
    return [];
  }

  // Hàng nút dưới cùng, tùy việc đang làm.
  function gameButtons(mode, { pos }) {
    if (mode === 'play') {
      const { remote, color } = state.play;
      return [
        !remote && off(button('↩ Đi lại', act.takeback), !play.takebackCount()), !remote && off(hint(), !play.canMove()),
        color !== 'both' && !state.play.lesson && off(button('½ Cầu hòa', act.offerDraw), state.game.moves.length < 2), button('⚑ Đầu hàng', act.resign),
      ];
    }
    if (mode === 'over') {
      if (state.play.lesson) return [state.play.lesson.next && lessonPassed(state.play) && button('Bài tiếp →', state.play.lesson.next, 'primary'), button('↻ Thử lại', act.rematch), button('🔍 Xem lại', act.review)];
      return [button('🔍 Xem lại ván', act.review, 'primary'), button('↻ Đấu lại', act.rematch), button('Ván mới', act.newGame)];
    }
    if (mode === 'drill') return [];
    const live = pos.legalMoves().length > 0;
    return [live && button('♟ Đấu từ thế này', act.playHere), mode === 'free' && button('🛠 Xếp thế cờ', act.editHere), mode === 'review' && button('Ván khác', act.pickGame)];
  }

  // ---------- Bảng kết quả ----------

  function resultTitle({ result, color, lesson }) {
    if (lesson) return lessonPassed(state.play) ? 'Đạt! 🎉' : 'Chưa đạt, thử lại nhé';
    if (result.score === '1/2-1/2') return 'Hòa';
    const winner = result.score === '1-0' ? 'w' : 'b';
    if (color === 'both') return winner === 'w' ? 'Trắng thắng!' : 'Đen thắng!';
    return winner === color ? 'Bạn thắng! 🏆' : 'Bạn thua';
  }

  function drawResult() {
    const box = $('result'), show = !!state.play?.result && state.play.showResult && state.view === 'board';
    if (box.hidden !== show && !show) return;
    box.hidden = !show;
    if (!show) return;
    const { result, color, lesson, delta, helped, remote } = state.play, { headers } = state.game, points = { '1-0': ['1', '0'], '0-1': ['0', '1'] }[result.score] ?? ['½', '½'];
    const won = color !== 'both' && result.score === (color === 'w' ? '1-0' : '0-1');
    const side = (c, i) => el('div', { className: points[i] === '1' ? 'winner' : '' }, players.faceOf(c, 'large'), el('b', { textContent: headers[c === 'w' ? 'White' : 'Black'] || (c === 'w' ? 'Trắng' : 'Đen') }));
    // Chất lượng nước đi của bạn, nếu huấn luyện viên đã chấm.
    const mine = color === 'both' ? [] : state.judged.filter((j, k) => j && act.moverAt(k) === color), count = (kind) => mine.filter((j) => j.kind === kind).length;
    const counts = ['brilliant', 'great', 'best', 'mistake', 'miss', 'blunder'].filter(count).map((kind) => el('span', { title: CLASSES[kind].label }, icon(kind), String(count(kind))));
    const close = button('✕', () => { state.play.showResult = false; act.render(); }, 'ghost close');
    close.ariaLabel = 'Đóng';
    box.className = won ? 'won' : '';
    box.replaceChildren(...[
      close, el('h2', { textContent: resultTitle(state.play) }), el('p', { textContent: result.reason[0].toUpperCase() + result.reason.slice(1) }),
      !lesson && el('div', { className: 'versus' }, side('w', 0), el('strong', { textContent: points.join(' – ') }), side('b', 1)),
      delta != null && el('p', { className: 'rating' }, 'Điểm đấu máy: ', el('b', { textContent: profile.rating }), el('span', { className: delta >= 0 ? 'up' : 'down', textContent: ` ${delta >= 0 ? '+' : ''}${delta}` })),
      delta == null && helped && !remote && el('p', { textContent: 'Có đi lại hoặc xem gợi ý nên ván này không tính điểm.' }),
      counts.length && el('div', { className: 'counts' }, ...counts),
      ...gameButtons('over', {}).filter(Boolean).map((b) => { b.classList.toggle('big', b.classList.contains('primary')); return b; }),
    ].filter(Boolean));
  }

  return {
    drawResult,
    // view: { mode, pos, fen, current, judged, tactics, focus }
    draw(view) {
      const { mode } = view, report = mode === 'review' && state.tab === 'report', racing = !!state.drill?.race;
      $('title').textContent = title(mode);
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
      drawOpening(mode);
      drawTactics(report ? [] : view.tactics, view.focus);
      const analysing = ['review', 'free', 'lesson'].includes(mode) || (mode === 'drill' && state.branch.length > 0);
      $('engine-lines').hidden = !analysing || report || !prefs.lines || !view.pos.legalMoves().length;
      $('moves').hidden = racing || (mode === 'lesson' && !state.branch.length);
      $('graph').toggleAttribute('hidden', !(mode === 'review' || mode === 'free') || !state.evals.filter(Boolean).length || !state.game.moves.length);
      online.draw();
      drawResult();
    },
  };
}
