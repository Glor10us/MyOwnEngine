// Trang Hồ sơ: điểm, biểu đồ, chỗ còn yếu, ván đã chơi, sao lưu dữ liệu.
import { parsePgn } from '../src/pgn.js';
import { BASICS } from '../src/lessons.js';
import { AVATARS, art, faceBox, owl } from './art.js';
import { lineChart } from './chart.js';
import { TABS, progress } from './learn.js';
import { prefs, setPref } from './prefs.js';
import { download } from './share.js';
import { eraseData, exportData, importData, profile, puzzleStats, reviewedAccuracy, streakDays, week } from './store.js';
import { $, button, confirmDialog, dayText, el, emptyState, gameRow, glyph, openDialog, toast } from './ui.js';

// Dòng cho một ván đã chơi ở đây. open(ván đã đọc, bên người chơi, mặt hai bên).
export function ownGameRow(g, open) {
  const name = g.title ?? g.botName, accuracy = reviewedAccuracy(g.pgn.match(/\[GameId "([^"]+)"\]/)?.[1])?.[g.color ?? 'w'];
  const result = g.color ? (g.points === 1 ? 'win' : g.points ? 'draw' : 'loss') : '';
  const faces = g.color ? { [g.color]: prefs.face, [g.color === 'w' ? 'b' : 'w']: g.face } : {};
  return gameRow({
    result, mark: { '1-0': '1–0', '0-1': '0–1' }[g.score] ?? '½–½', title: g.color ? `gặp ${name}` : name, color: g.color, face: faceBox(g.face ?? 'same'),
    note: el('span', {}, `${g.reason} · `, el('span', { className: 'extra', textContent: `${Math.ceil(g.plies / 2)} nước · ` }), dayText(g.date)),
    right: [accuracy != null && `${accuracy.toFixed(0)}%`, g.delta != null && `${g.delta >= 0 ? '+' : ''}${g.delta}`].filter(Boolean).join(' · '), tone: g.delta > 0 ? 'up' : g.delta < 0 ? 'down' : '',
    open: () => open({ game: parsePgn(g.pgn), viewer: g.color, faces }),
  });
}

// Bảy ô ngày, ô nào có chơi thì sáng.
export const weekStrip = () => el('div', { className: 'week' }, ...week().map(({ name, active, today }) => el('span', { className: `${active ? 'on' : ''} ${today ? 'today' : ''}` },
  el('i', {}, active && glyph('flame')), el('small', { textContent: name }))));

function editDialog(draw) {
  const name = el('input', { value: prefs.name, maxLength: 20, ariaLabel: 'Tên của bạn' }), faces = el('div', { className: 'faces' }), big = el('div', { className: 'big-face' });
  const drawFaces = () => {
    big.replaceChildren(faceBox(prefs.face, 'giant'));
    faces.replaceChildren(...Object.keys(AVATARS).map((f) => el('button', { type: 'button', className: prefs.face === f ? 'active' : '', ariaPressed: String(prefs.face === f), ariaLabel: `Hình ${f}`, onclick: () => { setPref('face', f); drawFaces(); } }, faceBox(f))));
  };
  drawFaces();
  return openDialog('Tên và hình đại diện', (close) => el('form', { className: 'stack', onsubmit: (e) => { e.preventDefault(); setPref('name', name.value.trim() || 'Bạn'); close(); } },
    big, name, faces, el('button', { className: 'primary big', textContent: 'Lưu' })), 'narrow').then(draw);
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
    const stat = (picture, tint, value, label) => el('div', { className: `stat ${tint}` }, art(picture), el('div', {}, el('b', { textContent: value }), el('small', { textContent: label })));
    const advice = adviceButtons(profile.missed), file = el('input', { type: 'file', accept: '.json', hidden: true, onchange: () => file.files[0] && restore(file.files[0]) });
    const days = streakDays(), me = el('div', { className: 'me' }, faceBox(prefs.face, 'giant'),
      el('div', { className: 'me-text' }, el('h1', { textContent: prefs.name }), el('p', { textContent: days ? `${days} ngày liên tiếp` : 'Chơi, giải đố hoặc học để bắt đầu chuỗi ngày.' }), weekStrip()), button('Sửa', () => editDialog(draw), 'glass', 'edit'));
    // Biểu đồ điểm; ít dữ liệu quá thì nói rõ phải làm gì.
    const chart = (title, values, empty) => el('div', { className: 'box' }, el('div', { className: 'box-head' }, el('h2', { textContent: title })), values.length > 1 ? lineChart(values, title) : el('p', { className: 'muted chart-empty', textContent: empty }));
    root.replaceChildren(me,
      el('div', { className: 'stats' }, stat('robot', 'tint-green', profile.rating, 'điểm đấu máy'), stat('trophy', 'tint-gold', `${profile.win} / ${profile.draw} / ${profile.loss}`, 'thắng / hòa / thua'), stat('puzzle', 'tint-orange', puzzleStats.rating, 'điểm câu đố'), stat('check', 'tint-teal', puzzleStats.solved, 'câu đố giải đúng')),
      el('div', { className: 'columns' }, chart('Điểm đấu máy', profile.history, 'Chơi hai ván có tính điểm để thấy biểu đồ.'), chart('Điểm câu đố', puzzleStats.history, 'Giải hai câu đố để thấy biểu đồ.')),
      el('div', { className: 'columns' },
        el('div', { className: 'box' }, el('h2', { textContent: 'Ván đã chơi' }),
          profile.games.length ? el('div', { className: 'rows' }, ...profile.games.slice(0, shown).map((g) => ownGameRow(g, openGame))) : emptyState(owl('calm'), 'Chưa có ván nào', 'Vào “Chơi” để bắt đầu ván đầu tiên.'),
          profile.games.length > shown && button('Xem thêm', () => { shown += 20; draw(); }, 'wide', 'down')),
        el('div', { className: 'stack' },
          el('div', { className: 'box' }, el('h2', { textContent: 'Tiến độ học' }), ...TABS.filter(([id]) => id !== 'game').map(([id, name, picture]) => {
            const [done, total] = progress(id);
            return el('div', { className: 'progress' }, art(picture), el('span', { textContent: name }), el('progress', { max: total, value: done, ariaLabel: name }), el('small', { textContent: `${done}/${total}` }));
          })),
          el('div', { className: 'box' }, el('div', { className: 'box-head' }, art('target'), el('h2', { textContent: 'Đòn hay bỏ lỡ' })), advice.length ? el('div', { className: 'chips' }, ...advice) : el('p', { className: 'muted', textContent: 'Xem lại vài ván để máy biết bạn cần luyện gì.' })),
          el('div', { className: 'box' }, el('h2', { textContent: 'Dữ liệu' }), el('p', { className: 'muted', textContent: 'Mọi thứ chỉ lưu trong trình duyệt này. Muốn chuyển sang máy khác thì sao lưu rồi khôi phục ở máy đó.' }), file,
            el('div', { className: 'actions' }, button('Sao lưu', () => download('MyOwnEngine-sao-luu.json', new Blob([exportData()], { type: 'application/json' })), '', 'save'), button('Khôi phục', () => file.click(), '', 'folder'), button('Xóa hết', erase, 'danger', 'trash'))))));
  }

  return { draw };
}
export const isNewcomer = () => !profile.games.length && !puzzleStats.solved && !puzzleStats.failed && !progress('basic')[0] && BASICS.length > 0;
