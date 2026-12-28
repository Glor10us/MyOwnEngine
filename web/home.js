// Trang chủ: lời chào, các chế độ chính, câu đố trong ngày, bài học tiếp theo, ván gần đây.
import { art, owl } from './art.js';
import { botOf } from './bots.js';
import { TABS, progress } from './learn.js';
import { savedGame } from './play.js';
import { prefs } from './prefs.js';
import { isNewcomer, ownGameRow, weekStrip } from './profile.js';
import { dailyCard } from './puzzles.js';
import { profile, puzzleStats, streakDays } from './store.js';
import { $, button, el, emptyState, glyph, miniBoard } from './ui.js';

// go: { play, bot, friend, puzzle, daily, review, profile, learn, resume }, mỗi mục là một hành động.
export function createHome({ go, openGame, learn }) {
  const root = $('page-home');

  function hero() {
    const saved = savedGame(), foe = saved?.level && botOf(saved.level), days = streakDays(), name = prefs.name === 'Bạn' ? 'bạn' : prefs.name, turns = saved && Math.ceil(saved.moves.length / 2);
    const text = isNewcomer() ? 'Đấu với máy hoặc bạn bè, giải câu đố, học khai cuộc và xem lại ván. Miễn phí, không cần tài khoản.'
      : saved ? `${foe ? `${foe.name} đang chờ bạn` : 'Ván hai người cùng máy còn dở'}, mới đi ${turns} nước.`
        : days > 1 ? `Bạn đã chơi ${days} ngày liên tiếp. Giữ chuỗi nhé!` : 'Pha ấm trà rồi vào bàn thôi, đối thủ đang chờ.';
    return el('div', { className: 'hero' }, art('hero', 'hero-art'),
      el('div', { className: 'hero-text' },
        el('h1', { textContent: saved ? `Chào ${name}, chơi nốt ván dở nhé?` : `Chào ${name}, làm một ván chứ?` }), el('p', { textContent: text }),
        el('div', { className: 'actions' },
          saved ? button('Chơi tiếp ván dở', go.resume, 'primary big', 'play') : button('Chơi ngay', go.play, 'primary big', 'play'),
          saved ? button('Ván mới', go.play, 'glass big', 'plus') : button('Học cờ', go.learn, 'glass big', 'book'))));
  }

  const feature = (picture, tint, title, note, onclick) => el('button', { type: 'button', className: `tile feature ${tint}`, onclick }, art(picture), el('b', { textContent: title }), el('small', { textContent: note }));

  function lessonBox() {
    const lesson = learn.nextLesson();
    if (!lesson) return el('div', { className: 'box' }, emptyState(owl('happy'), 'Bạn đã học hết bài!', 'Ôn lại hoặc giải thêm câu đố nhé.', button('Giải câu đố', go.puzzle)));
    const [done, total] = TABS.map(([id]) => progress(id)).reduce((sum, [a, b]) => [sum[0] + a, sum[1] + b], [0, 0]);
    return el('div', { className: 'box next-lesson' }, el('h2', { textContent: 'Học tiếp' }),
      el('button', { type: 'button', className: 'lesson-card', onclick: lesson.open }, miniBoard(lesson.fen, lesson.flipped), el('span', {}, el('small', { textContent: lesson.kind }), el('b', { textContent: lesson.name }), el('em', {}, 'Mở bài', glyph('right')))),
      el('div', { className: 'learned-total' }, el('progress', { max: total, value: done, ariaLabel: 'Tiến độ học' }), el('small', { textContent: `Đã học ${done}/${total} bài` })));
  }

  function draw() {
    const recent = profile.games.slice(0, 4), days = streakDays();
    root.replaceChildren(hero(),
      el('div', { className: 'features' },
        feature('robot', 'tint-green', 'Chơi với máy', `15 đối thủ · điểm của bạn ${profile.rating}`, go.bot), feature('friends', 'tint-blue', 'Đấu với bạn', 'Gửi một link là chơi', go.friend),
        feature('puzzle', 'tint-orange', 'Giải câu đố', `Điểm của bạn ${puzzleStats.rating}`, go.puzzle), feature('review', 'tint-teal', 'Phân tích ván', 'Chess.com, Lichess, PGN', go.review)),
      el('div', { className: 'home-grid' },
        dailyCard(go.daily),
        el('div', { className: 'stack' },
          el('div', { className: 'box streak-box' }, art('flame'), el('div', {}, el('b', { textContent: days ? `${days} ngày liên tiếp` : 'Bắt đầu chuỗi ngày' }), el('small', { textContent: days ? 'Mỗi ngày một ván, một câu đố hay một bài học.' : 'Chơi, giải đố hoặc học một bài để thắp lửa.' })), weekStrip()),
          lessonBox()),
        el('div', { className: 'box' }, el('div', { className: 'box-head' }, el('h2', { textContent: 'Ván gần đây' }), recent.length > 0 && button('Tất cả', go.profile, 'ghost link')),
          recent.length ? el('div', { className: 'rows' }, ...recent.map((g) => ownGameRow(g, openGame)))
            : emptyState(owl('calm'), 'Chưa có ván nào', 'Ván bạn chơi sẽ hiện ở đây để xem lại và phân tích.', button('Chơi ván đầu tiên', go.play, '', 'play')))));
  }
  return { draw };
}
