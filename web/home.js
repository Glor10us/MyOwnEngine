// Trang chủ: việc nên làm tiếp, câu đố trong ngày, ván gần đây.
import { botOf } from './bots.js';
import { savedGame } from './play.js';
import { prefs } from './prefs.js';
import { isNewcomer, ownGameRow } from './profile.js';
import { dailyPuzzle, loadPuzzles } from './puzzles.js';
import { profile, puzzleStats, streakDays, today } from './store.js';
import { $, el, faceBox, miniBoard } from './ui.js';

// go: { play, friend, puzzle, daily, review, profile, resume }, mỗi mục là một hành động.
export function createHome({ go, openGame, learn, solver }) {
  const root = $('page-home');
  const tile = (mark, title, note, onclick, className = '') => el('button', { type: 'button', className: `tile big-tile ${className}`, onclick }, el('i', { textContent: mark }), el('span', {}, el('b', { textContent: title }), el('small', { textContent: note })));

  async function draw() {
    const saved = savedGame(), foe = saved?.level && botOf(saved.level), days = streakDays(), done = puzzleStats.daily === today(), lesson = learn.nextLesson(), recent = profile.games.slice(0, 5);
    const daily = el('button', { type: 'button', className: 'daily', onclick: go.daily }, el('span', {}, el('b', { textContent: 'Câu đố hôm nay' }), el('small', { textContent: done ? '✓ Đã làm, mai có câu mới' : 'Bấm để giải' })));
    root.replaceChildren(...[
      el('div', { className: 'me' }, faceBox(prefs.face, 'huge'), el('div', {}, el('h1', { textContent: `Chào ${prefs.name === 'Bạn' ? 'bạn' : prefs.name}!` }),
        el('p', { className: 'muted', textContent: isNewcomer() ? 'Đấu với máy hoặc bạn bè, giải câu đố, học khai cuộc và xem lại ván. Miễn phí, không cần tài khoản.' : days ? `🔥 ${days} ngày liên tiếp. Giữ chuỗi nhé!` : 'Hôm nay chơi một ván chứ?' }))),
      saved && tile(foe?.face ?? '👥', 'Chơi tiếp ván dở', `${foe ? `Gặp ${foe.name}` : 'Hai người cùng máy'} · ${Math.ceil(saved.moves.length / 2)} nước`, go.resume, 'resume'),
      el('div', { className: 'tiles wide-tiles' },
        tile('🤖', 'Chơi với máy', `15 đối thủ · điểm của bạn ${profile.rating}`, go.play), tile('🔗', 'Đấu với bạn', 'Gửi một link là chơi', go.friend),
        tile('🧩', 'Giải câu đố', `Điểm ${puzzleStats.rating}`, go.puzzle), tile('🔍', 'Phân tích ván', 'Chess.com, Lichess, PGN', go.review)),
      el('div', { className: 'columns' },
        el('div', { className: 'box' }, daily),
        el('div', { className: 'box' },
          lesson && el('button', { type: 'button', className: 'tile next', onclick: lesson.open }, el('small', { textContent: `Học tiếp · ${lesson.kind}` }), el('b', { textContent: lesson.name })),
          el('h2', { textContent: 'Ván gần đây' }), el('div', { className: 'rows' }, ...recent.map((g) => ownGameRow(g, openGame))),
          recent.length ? el('button', { type: 'button', className: 'wide', textContent: 'Xem hồ sơ', onclick: go.profile }) : el('p', { className: 'muted', textContent: 'Ván bạn chơi sẽ hiện ở đây.' }))),
    ].filter(Boolean));
    try { await loadPuzzles(); } catch { return; }
    const p = dailyPuzzle();
    if (daily.isConnected) daily.prepend(miniBoard(p.fen, solver(p) === 'b'));
  }
  return { draw };
}
