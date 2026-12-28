// Trang Phân tích: lấy ván từ Chess.com, Lichess, link, tệp PGN, hoặc mở một thế cờ.
import { cleanFen } from '../src/fen.js';
import { outcomeOf } from '../src/game.js';
import { parsePgn } from '../src/pgn.js';
import { GAMES } from '../src/openings.js';
import { art, owl } from './art.js';
import { gameId, reviewedAccuracy } from './store.js';
import { $, button, dayText, el, emptyState, gameRow, glyph, miniBoard, toast } from './ui.js';

const LICHESS = 'https://lichess.org', PAGE = 50;
const SPEEDS = { bullet: ['bolt', 'Bullet'], ultraBullet: ['bolt', 'Bullet'], blitz: ['flame', 'Blitz'], rapid: ['timer', 'Rapid'], classical: ['hourglass', 'Chậm'], daily: ['sun', 'Theo ngày'], correspondence: ['sun', 'Theo ngày'] };
const SITES = { chesscom: 'Chess.com', lichess: 'Lichess' };

// Tên tài khoản đã dùng, để biết bạn cầm bên nào.
const accounts = { chesscom: localStorage.getItem('chesscom-user') ?? '', lichess: '', site: 'chesscom' };
try { Object.assign(accounts, JSON.parse(localStorage.getItem('accounts'))); } catch { /* chưa có thì thôi */ }

export function viewerOf({ White = '', Black = '' }) {
  const mine = [accounts.chesscom, accounts.lichess].filter(Boolean).map((n) => n.toLowerCase());
  return mine.includes(White.toLowerCase()) ? 'w' : mine.includes(Black.toLowerCase()) ? 'b' : null;
}

async function getJson(path, params) {
  let res;
  try { res = await fetch(`/api/${path}?${new URLSearchParams(params)}`); } catch { throw new Error('Mất kết nối mạng.'); }
  const data = await res.json().catch(() => ({ error: 'Máy chủ trả lời lạ, thử lại sau.' }));
  if (!res.ok) throw new Error(data.error);
  return data;
}
async function lichess(path, accept) {
  let res;
  try { res = await fetch(LICHESS + path, { headers: { Accept: accept } }); } catch { throw new Error('Không kết nối được tới Lichess.'); }
  if (res.status === 404) throw new Error('Lichess không tìm thấy tài khoản hoặc ván này.');
  if (res.status === 429) throw new Error('Lichess đang giới hạn tần suất, thử lại sau một phút.');
  if (!res.ok) throw new Error(`Lichess trả lỗi ${res.status}.`);
  return res.text();
}

// ---------- Đưa mọi nguồn về cùng một dạng ----------
// { pgn, id, white: { name, rating }, black, winner: 'w' | 'b' | null, speed, date, me: 'w' | 'b' | null }

const headersOf = (pgn) => Object.fromEntries([...pgn.matchAll(/^\s*\[(\w+)\s+"([^"]*)"\]/gm)].map((m) => [m[1], m[2]]));
const idOf = (pgn) => gameId(headersOf(pgn)); // cùng mã với lúc lưu kết quả phân tích
const sideOf = (user, white) => (user.toLowerCase() === white.toLowerCase() ? 'w' : 'b');
const fromChessCom = (user) => (g) => ({
  pgn: g.pgn, id: idOf(g.pgn), speed: g.timeClass, date: new Date(g.endTime * 1000), me: sideOf(user, g.white.username),
  white: { name: g.white.username, rating: g.white.rating }, black: { name: g.black.username, rating: g.black.rating },
  winner: g.white.result === 'win' ? 'w' : g.black.result === 'win' ? 'b' : null,
});
function fromLichess(user) {
  const player = (p) => ({ name: p.user?.name ?? (p.aiLevel ? `Stockfish cấp ${p.aiLevel}` : 'Ẩn danh'), rating: p.rating });
  return (g) => ({
    pgn: g.pgn, id: idOf(g.pgn), speed: g.speed, date: new Date(g.lastMoveAt), me: sideOf(user, g.players.white.user?.name ?? ''),
    white: player(g.players.white), black: player(g.players.black), winner: g.winner ? g.winner[0] : null,
  });
}
function fromPgn(pgn) {
  const headers = headersOf(pgn);
  return {
    pgn, id: gameId(headers), date: headers.Date ?? '', me: viewerOf(headers), winner: outcomeOf({ headers })?.winner ?? null,
    white: { name: headers.White || 'Trắng', rating: headers.WhiteElo }, black: { name: headers.Black || 'Đen', rating: headers.BlackElo },
  };
}

// openGame({ game, viewer }), openPosition(fen), openEditor().
export function createImport({ openGame, openPosition, openEditor }) {
  const root = $('page-review');
  let games = [], months = [], older = null, user = '', loading = false; // older(): tải thêm ván cũ hơn
  let filter = { speed: '', result: '' }, ticket = 0;

  function open(pgn) {
    const game = parsePgn(pgn);
    openGame({ game, viewer: viewerOf(game.headers) });
  }

  // ---------- Danh sách ván theo tài khoản ----------

  async function loadUser(name, site = accounts.site) {
    const mine = ++ticket;
    user = name.trim();
    if (!user) return;
    accounts.site = site;
    Object.assign(accounts, { [site]: user });
    games = [];
    months = [];
    older = null;
    loading = true;
    drawList();
    try {
      if (site === 'chesscom') {
        ({ months } = await getJson('months', { user }));
        if (mine !== ticket) return;
        if (!months.length) throw new Error('Tài khoản này chưa có ván nào.');
      }
      localStorage.setItem('accounts', JSON.stringify(accounts));
      await more(mine, site === 'chesscom' ? monthLoader(user) : lichessLoader(user));
    } catch (e) {
      if (mine === ticket) toast(e.message, true);
    }
    if (mine === ticket) { loading = false; drawList(); }
  }

  // Bộ tải trả về từng phần ván, và null khi đã hết.
  function monthLoader(name) {
    let at = 0;
    return async () => {
      let list = [];
      while (at < months.length && !list.length) list = (await getJson('games', { user: name, month: months[at++] })).games.map(fromChessCom(name));
      return { list, end: at >= months.length };
    };
  }
  function lichessLoader(name) {
    let until = '';
    return async () => {
      const text = await lichess(`/api/games/user/${encodeURIComponent(name)}?max=${PAGE}&pgnInJson=true&clocks=true&perfType=ultraBullet,bullet,blitz,rapid,classical,correspondence${until}`, 'application/x-ndjson');
      const raw = text.trim().split('\n').filter(Boolean).map((line) => JSON.parse(line));
      if (raw.length) until = `&until=${raw.at(-1).createdAt - 1}`;
      return { list: raw.filter((g) => g.variant === 'standard' && g.pgn).map(fromLichess(name)), end: raw.length < PAGE };
    };
  }
  async function more(mine, load) {
    const { list, end } = await load();
    if (mine !== ticket) return;
    games.push(...list);
    older = end ? null : () => {
      loading = true;
      drawList();
      return more(mine, load).catch((e) => toast(e.message, true)).finally(() => { if (mine === ticket) { loading = false; drawList(); } });
    };
  }

  // ---------- Ô nhập thông minh ----------

  const FEN = /^([pnbrqk1-8]+\/){7}[pnbrqk1-8]+(\s|$)/i;
  async function openText(text) {
    const value = text.trim();
    if (!value) throw new Error('Hãy dán PGN, link ván hoặc FEN vào ô trước.');
    const own = value.match(/^https?:\/\/\S+(#(?:g|fen)=\S+)$/);
    if (own) { location.hash = own[1]; return; }
    if (/^(https?:\/\/)?(www\.)?chess\.com\//.test(value)) { open((await getJson('game', { url: value })).game.pgn); return; }
    const li = value.match(/^(?:https?:\/\/)?lichess\.org\/(?:game\/)?([A-Za-z0-9]{8})(?:[A-Za-z0-9]{4})?(?:[/?#].*)?$/);
    if (li) { open(await lichess(`/game/export/${li[1]}?clocks=true&evals=false`, 'application/x-chess-pgn')); return; }
    if (/^https?:\/\//.test(value)) throw new Error('Chưa mở được link này. Hãy dùng link ván của Chess.com hoặc Lichess, hoặc dán PGN.');
    if (FEN.test(value)) { openPosition(cleanFen(value)); return; }
    if (/^[\w-]{3,25}$/.test(value)) { accounts[accounts.site] = value; draw(); await loadUser(value); return; }
    const parts = value.split(/\n(?=\[Event\s)/).filter((p) => /\d+\.|\[\w+\s+"/.test(p));
    if (parts.length < 2) { open(value); return; }
    ticket++;
    user = '';
    older = null;
    loading = false;
    games = parts.slice(0, 500).map(fromPgn);
    drawList();
    toast(`Tệp có ${parts.length} ván, chọn một ván bên dưới.`);
  }
  const attempt = (task) => Promise.resolve().then(task).catch((e) => toast(e.message, true));
  const openFile = (file) => attempt(async () => openText(await file.text()));

  // ---------- Vẽ ----------

  const resultOf = (g) => (!g.winner ? 'draw' : !g.me ? '' : g.winner === g.me ? 'win' : 'loss');

  function row(g) {
    const scores = reviewedAccuracy(g.id), accuracy = scores && (g.me ? scores[g.me] : (scores.w + scores.b) / 2), when = g.date instanceof Date ? dayText(g.date) : g.date.replaceAll('.', '/');
    const foe = g.me === 'w' ? g.black : g.white, name = (p) => `${p.name}${p.rating ? ` (${p.rating})` : ''}`;
    return gameRow({
      result: resultOf(g), mark: g.winner === 'w' ? '1–0' : '0–1', open: () => attempt(() => open(g.pgn)),
      title: g.me ? `gặp ${name(foe)}` : `${name(g.white)} – ${name(g.black)}`, color: g.me,
      note: [SPEEDS[g.speed] ?? g.speed, when], right: accuracy ? `${accuracy.toFixed(0)}%` : '',
    });
  }

  function list() {
    const shown = games.filter((g) => (!filter.speed || SPEEDS[g.speed]?.[1] === filter.speed) && (!filter.result || resultOf(g) === filter.result));
    const speeds = [...new Set(games.map((g) => SPEEDS[g.speed]?.[1]).filter(Boolean))];
    const chip = (key, value, text) => button(text, () => { filter = { ...filter, [key]: filter[key] === value ? '' : value }; drawList(); }, filter[key] === value ? 'active' : '');
    return [
      games.length > 0 && el('div', { className: 'chips' }, ...(speeds.length > 1 ? speeds.map((s) => chip('speed', s, s)) : []), ...(user ? [['win', 'Thắng'], ['loss', 'Thua'], ['draw', 'Hòa']].map(([r, t]) => chip('result', r, t)) : [])),
      el('div', { className: 'rows' }, ...shown.map(row)),
      games.length > 0 && !shown.length && el('p', { className: 'muted', textContent: 'Không có ván nào khớp bộ lọc.' }),
      loading && el('div', { className: 'loading' }, el('i'), 'Đang tải ván…'),
      older && !loading && button('Tải thêm ván cũ hơn', () => older(), 'wide', 'down'),
      !games.length && !loading && emptyState(owl('calm'), 'Ván của bạn sẽ hiện ở đây', 'Nhập tên tài khoản rồi bấm Tải ván. Không cần mật khẩu.'),
    ].filter(Boolean);
  }
  // Chỉ vẽ lại danh sách, để không làm mất chữ đang gõ ở các ô bên cạnh.
  const drawList = () => $('import-list')?.replaceChildren(...list());

  // Ván nổi tiếng để ai chưa có ván cũng xem thử được.
  function sample(g) {
    const [name, moves] = g.lines[0], [White, Black] = name.includes(' – ') ? name.split(' – ') : g.name.replace(/ \(.*/, '').split(' – ');
    const pgn = `[Event "${g.name}"]\n[White "${White}"]\n[Black "${Black}"]\n[Result "1-0"]\n\n${moves} 1-0`, title = g.name.replace(/ \((.*)\)/, '');
    return el('button', { type: 'button', className: 'tile sample', onclick: () => attempt(() => open(pgn)) }, miniBoard(parsePgn(pgn).moves.at(-1).fen), el('b', { textContent: title }), el('small', { textContent: g.name.match(/\((.*)\)/)?.[1] ?? '' }));
  }

  function draw() {
    const typed = $('import-text')?.value ?? '', { site } = accounts;
    const text = el('textarea', { id: 'import-text', rows: 4, value: typed, placeholder: 'Dán PGN, link ván Chess.com / Lichess, hoặc FEN', spellcheck: false });
    const file = el('input', { type: 'file', accept: '.pgn,.txt', hidden: true, onchange: () => { if (file.files[0]) openFile(file.files[0]); } });
    const name = el('input', { value: accounts[site], placeholder: 'Tên tài khoản', autocomplete: 'off', spellcheck: false, required: true, ariaLabel: `Tên tài khoản ${SITES[site]}` });
    const form = el('form', { className: 'row', onsubmit: (e) => { e.preventDefault(); loadUser(name.value); } }, el('label', { className: 'search' }, glyph('user'), name), el('button', { className: 'primary', textContent: 'Tải ván' }));
    const source = (picture, tint, title, note, onclick) => el('button', { type: 'button', className: `tile source ${tint}`, onclick }, art(picture), el('span', {}, el('b', { textContent: title }), el('small', { textContent: note })));
    root.replaceChildren(
      el('div', { className: 'page-head' }, el('h1', { textContent: 'Phân tích ván cờ' }), el('p', { textContent: 'Máy chấm từng nước, chỉ ra chỗ hay, chỗ sai và nước nên đi.' })),
      el('div', { className: 'columns' },
        el('div', { className: 'box' }, el('div', { className: 'box-head' }, art('globe'), el('h2', { textContent: 'Từ tài khoản của bạn' })),
          el('div', { className: 'segments' }, ...Object.entries(SITES).map(([id, label]) => button(label, () => { accounts.site = id; ticket++; games = []; older = null; loading = false; draw(); if (accounts[id]) loadUser(accounts[id]); }, id === site ? 'active' : ''))),
          form, el('div', { id: 'import-list', className: 'stack' }, ...list())),
        el('div', { className: 'stack' },
          el('div', { className: 'box' }, el('h2', { textContent: 'Dán ván hoặc thế cờ' }), text, file, button('Mở ván', () => attempt(() => openText(text.value)), 'primary wide', 'search'),
            el('div', { className: 'sources' }, source('folder', 'tint-orange', 'Chọn tệp PGN', matchMedia('(pointer: coarse)').matches ? 'có sẵn trong máy' : 'hoặc kéo thả vào trang', () => file.click()), source('board', 'tint-green', 'Bàn trống', 'đi thử tự do', () => openPosition()), source('editor', 'tint-blue', 'Xếp thế cờ', 'đặt quân tùy ý', openEditor))),
          el('div', { className: 'box' }, el('h2', { textContent: 'Chưa có ván? Xem thử ván nổi tiếng' }), el('div', { className: 'samples' }, ...GAMES.map(sample))))));
  }

  window.addEventListener('dragover', (e) => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
  window.addEventListener('drop', (e) => { const [dropped] = e.dataTransfer?.files ?? []; if (dropped) { e.preventDefault(); openFile(dropped); } });

  return {
    draw() {
      draw();
      // Đã biết tài khoản thì tải sẵn danh sách.
      if (!games.length && !loading && accounts[accounts.site]) loadUser(accounts[accounts.site]);
    },
    open, openText,
  };
}
