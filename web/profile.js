// Trang Hồ sơ: điểm, biểu đồ, chỗ còn yếu, ván đã chơi, sao lưu dữ liệu.
import { parsePgn } from '../src/pgn.js';
import { BASICS } from '../src/lessons.js';
import { lineChart } from './chart.js';
import { progress } from './learn.js';
import { FACES, prefs, setPref } from './prefs.js';
import { download } from './share.js';
import { eraseData, exportData, importData, profile, puzzleStats, reviewedAccuracy, streakDays } from './store.js';
import { $, button, confirmDialog, el, faceBox, gameRow, openDialog, toast } from './ui.js';

// Dòng cho một ván đã chơi ở đây. open(ván đã đọc, bên người chơi, mặt hai bên).
export function ownGameRow(g, open) {
  const name = g.title ?? g.botName, accuracy = reviewedAccuracy(g.pgn.match(/\[GameId "([^"]+)"\]/)?.[1])?.[g.color ?? 'w'];
  const result = g.color ? (g.points === 1 ? 'win' : g.points ? 'draw' : 'loss') : '';
  const faces = g.color ? { [g.color]: prefs.face, [g.color === 'w' ? 'b' : 'w']: g.face } : {};
  return gameRow({
    result, mark: { '1-0': '1', '0-1': '0' }[g.score] ?? '½', title: g.color ? `${g.color === 'w' ? '⚪' : '⚫'} gặp ${name}` : name,
    note: [g.reason, `${Math.ceil(g.plies / 2)} nước`, new Date(g.date).toLocaleDateString('vi-VN')].join(' · '),
    right: [accuracy != null && `${accuracy.toFixed(0)}%`, g.delta != null && `${g.delta >= 0 ? '+' : ''}${g.delta}`].filter(Boolean).join(' · ') || 'Phân tích →',
    open: () => open({ game: parsePgn(g.pgn), viewer: g.color, faces }),
  });
}

function editDialog(draw) {
  const name = el('input', { value: prefs.name, maxLength: 20, ariaLabel: 'Tên của bạn' }), faces = el('div', { className: 'faces' });
  const drawFaces = () => faces.replaceChildren(...FACES.map((f) => button(f, () => { setPref('face', f); drawFaces(); }, prefs.face === f ? 'active' : '')));
  drawFaces();
  return openDialog('Tên và hình đại diện', (close) => el('form', { className: 'stack', onsubmit: (e) => { e.preventDefault(); setPref('name', name.value.trim() || 'Bạn'); close(); } },
    name, faces, el('button', { className: 'primary', textContent: 'Lưu' })), 'narrow').then(draw);
}

export function createProfile({ openGame, adviceButtons }) {
  const root = $('page-profile');
  let shown = 10;

  async function restore(file) {
    try { importData(await file.text()); } catch (e) { toast(e instanceof SyntaxError ? 'Tệp này không đọc được.' : e.message, true); return; }
    location.reload();
  }
  async function erase() {
    if (!await confirmDialog('Xóa toàn bộ dữ liệu?', 'Điểm, ván đã chơi, tiến độ học và cài đặt trên trình duyệt này sẽ mất hẳn. Hãy sao lưu trước nếu cần.', 'Xóa hết', 'Giữ lại')) return;
    eraseData();
    location.hash = '#/';
    location.reload();
  }

  function draw() {
    const number = (value, label) => el('div', { className: 'number' }, el('b', { textContent: value }), el('small', { textContent: label }));
    const advice = adviceButtons(profile.missed), file = el('input', { type: 'file', accept: '.json', hidden: true, onchange: () => file.files[0] && restore(file.files[0]) });
    const lessons = [['basic', 'Cơ bản'], ['opening', 'Khai cuộc'], ['gambit', 'Gambit'], ['trap', 'Bẫy'], ['endgame', 'Tàn cuộc'], ['strategy', 'Chiến lược']];
    const chart = (title, values) => [el('h3', { textContent: title }), values.length > 1 ? lineChart(values, title) : el('p', { className: 'muted', textContent: 'Chưa đủ dữ liệu để vẽ.' })];
    root.replaceChildren(
      el('div', { className: 'me' }, faceBox(prefs.face, 'huge'), el('div', {}, el('h1', { textContent: prefs.name }), el('p', { className: 'muted', textContent: `🔥 ${streakDays()} ngày liên tiếp` })), button('Sửa', () => editDialog(draw))),
      el('div', { className: 'numbers' }, number(profile.rating, 'điểm đấu máy'), number(`${profile.win} / ${profile.draw} / ${profile.loss}`, 'thắng / hòa / thua'), number(puzzleStats.rating, 'điểm câu đố'), number(puzzleStats.solved, 'câu đố giải đúng')),
      el('div', { className: 'columns' },
        el('div', { className: 'box' }, ...chart('Điểm đấu máy', profile.history), ...chart('Điểm câu đố', puzzleStats.history)),
        el('div', { className: 'box' }, el('h3', { textContent: 'Tiến độ học' }), ...lessons.map(([id, name]) => {
          const [done, total] = progress(id);
          return el('label', { className: 'progress' }, el('span', { textContent: name }), el('progress', { max: total, value: done }), el('small', { textContent: `${done}/${total}` }));
        }),
        el('h3', { textContent: 'Đòn hay bỏ lỡ' }), advice.length ? el('div', { className: 'chips' }, ...advice) : el('p', { className: 'muted', textContent: 'Xem lại vài ván để máy biết bạn cần luyện gì.' }))),
      el('div', { className: 'box' }, el('h2', { textContent: 'Ván đã chơi' }),
        el('div', { className: 'rows' }, ...profile.games.slice(0, shown).map((g) => ownGameRow(g, openGame))),
        profile.games.length ? '' : el('p', { className: 'muted', textContent: 'Chưa có ván nào. Vào “Chơi” để bắt đầu.' }),
        profile.games.length > shown ? button('Xem thêm', () => { shown += 20; draw(); }, 'wide') : ''),
      el('div', { className: 'box' }, el('h2', { textContent: 'Dữ liệu' }), el('p', { className: 'muted', textContent: 'Mọi thứ chỉ lưu trong trình duyệt này. Muốn chuyển sang máy khác thì sao lưu rồi khôi phục ở máy đó.' }), file,
        el('div', { className: 'actions' }, button('Sao lưu', () => download('MyOwnEngine-sao-luu.json', new Blob([exportData()], { type: 'application/json' }))), button('Khôi phục', () => file.click()), button('Xóa hết', erase, 'danger'))));
  }

  return { draw };
}
export const isNewcomer = () => !profile.games.length && !puzzleStats.solved && !puzzleStats.failed && !progress('basic')[0] && BASICS.length > 0;
