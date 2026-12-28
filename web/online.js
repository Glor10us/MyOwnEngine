// Chơi với bạn qua link mời. Chủ phòng quyết định thể thức; mỗi bên gửi toàn bộ trạng thái của mình,
// bên kia so với ván đang có rồi đi bù phần thiếu.
import { art, faceBox, faceId, owl } from './art.js';
import { $, button, copyText, el, glyph, toast } from './ui.js';
import { newSecret, openRelay } from './relay.js';
import { prefs, setPref } from './prefs.js';
import { siteLink } from './share.js';

const BEAT_MS = 8000;           // nhịp báo "tôi còn đây"
const AWAY_MS = 25000;          // im lặng lâu hơn thì coi như mất kết nối
const CLAIM_MS = 60000;         // vắng lâu hơn thì được xử thắng
const KEEP_MS = 2 * 3600 * 1000; // nhớ phòng để vào lại
const EMOTES = ['Chào bạn!', 'Nước hay!', 'Ối!', 'Khó quá', 'Chúc may mắn', 'Cảm ơn ván đấu'];
const ROUTE = '#/moi/';

const NOBODY = 'Đối thủ'; // bên kia chưa đặt tên
const hasName = () => prefs.name !== 'Bạn';
const other = (color) => (color === 'w' ? 'b' : 'w');
const clip = (text, size) => String(text ?? '').slice(0, size);
const tcText = (tc) => (tc ? `${tc.base / 60} phút${tc.inc ? ` + ${tc.inc} giây` : ''}` : 'Không giới hạn giờ');
export const secretIn = (hash) => (hash.startsWith(ROUTE) && /^[\w-]{20}$/.test(hash.slice(ROUTE.length)) ? hash.slice(ROUTE.length) : null);

const savedRoom = (role) => { try { return JSON.parse(localStorage.getItem(`online:${role}`)); } catch { return null; } };

// Giữ chỗ cho một phòng trong tab này; false nếu tab khác đang mở phòng đó.
function holdRoom(name) {
  if (!navigator.locks) return Promise.resolve(() => {});
  return new Promise((resolve) => {
    navigator.locks.request(name, { ifAvailable: true }, (lock) => {
      if (!lock) { resolve(null); return undefined; }
      return new Promise((release) => resolve(release));
    });
  });
}

// Ô đặt tên để bên kia biết là ai.
export const nameField = () => el('input', { value: hasName() ? prefs.name : '', placeholder: 'Tên của bạn (bạn bè sẽ thấy)', maxLength: 20, autocomplete: 'nickname', ariaLabel: 'Tên của bạn', onchange: (e) => setPref('name', e.target.value.trim() || 'Bạn') });

// startGame(options): mở ván mới. say(text, mine): hiện lời nói của đối thủ, hoặc của mình, cạnh tên.
export function createOnline({ state, play, startGame, render, say }) {
  let s = null; // phòng đang mở
  let lobbyView = null;

  const link = () => siteLink(ROUTE + s.secret);
  const inGame = () => !!s && !!state.play?.remote && s.started === s.room?.game;
  const myColor = () => (s.role === 'host' ? s.room.hostColor : other(s.room.hostColor));

  function send() {
    if (!s?.relay) return;
    s.seq = Math.max(s.seq + 1, Date.now());
    const playing = inGame();
    s.relay.send({
      id: s.id, seq: s.seq, name: hasName() ? prefs.name : '', face: prefs.face, joined: s.joined, bye: s.bye,
      room: s.role === 'host' ? { ...s.room, guest: s.peer?.id ?? null } : undefined,
      game: s.started, moves: playing ? state.game.moves.map((m) => m.uci).join(' ') : '',
      left: playing && state.play.clock ? Math.round(play.remaining(myColor())) : null,
      over: playing ? state.play.result : null, offer: s.offer, declined: s.declined, rematch: s.rematch, emote: s.emote,
    });
    save();
  }

  function save() {
    const { role, secret, id, room, peer, started, joined } = s;
    localStorage.setItem(`online:${role}`, JSON.stringify({
      role, secret, id, room, joined, started, peer: peer && { id: peer.id, name: peer.name, face: peer.face }, at: Date.now(),
      over: inGame() && !!state.play.result,
      moves: inGame() ? state.game.moves.map((m) => [m.uci, m.clock]) : [],
      clock: inGame() && state.play.clock ? { w: play.remaining('w'), b: play.remaining('b') } : null,
    }));
  }

  function begin(moves = [], clock) {
    const color = myColor(), me = prefs.name, them = s.peer.name;
    s.started = s.room.game;
    Object.assign(s, { offer: null, theirOffer: null, declined: null, rematch: null, theirRematch: false });
    startGame({
      color, tc: s.room.tc, remote: true, moves, clock: clock ?? undefined, faces: { [color]: prefs.face, [other(color)]: s.peer.face },
      headers: { Event: 'Ván với bạn', White: color === 'w' ? me : them, Black: color === 'w' ? them : me },
    });
  }

  // ---------- Nhận tin ----------

  function receive(m) {
    if (!s || typeof m?.seq !== 'number' || m.seq <= s.peerSeq) return;
    if (s.role === 'host') {
      if (!m.joined || (s.peer && s.peer.id !== m.id)) return; // người thứ ba
    } else {
      if (!m.room) return;
      s.full = !!m.room.guest && m.room.guest !== s.id;
      if (s.full) { draw(); return; }
      if (!s.room || m.room.game >= s.room.game) s.room = { tc: validTc(m.room.tc), hostColor: m.room.hostColor === 'b' ? 'b' : 'w', game: Number(m.room.game) || 1 };
    }
    s.peerSeq = m.seq;
    const back = s.peer?.away;
    s.peer = { id: m.id, name: clip(m.name, 20) || NOBODY, face: faceId(clip(m.face, 8) || 'bear'), seen: Date.now(), gone: !!m.bye };
    if (back) toast(`${s.peer.name} đã kết nối lại.`);
    if (m.bye && !s.saidBye) { s.saidBye = true; toast(`${s.peer.name} đã rời phòng.`); }

    const ready = s.role === 'host' || (s.joined && m.room.guest === s.id);
    if (ready && s.started !== s.room.game) { begin(); send(); }
    if (inGame() && m.game === s.started) follow(m);
    if (m.emote?.n && m.emote.n !== s.peerEmote) {
      if (s.peerEmote !== undefined || Date.now() - m.emote.n < 15000) say(clip(m.emote.text, 40));
      s.peerEmote = m.emote.n;
    } else s.peerEmote ??= 0;
    draw();
    render();
  }

  const validTc = (tc) => (tc && tc.base > 0 && tc.base <= 7200 && tc.inc >= 0 && tc.inc <= 60 ? { base: Number(tc.base), inc: Number(tc.inc) } : null);

  // Đi bù những nước bên kia đã đi, chỉnh đồng hồ, nhận kết quả và lời đề nghị.
  function follow(m) {
    const theirs = m.moves ? String(m.moves).split(' ') : [], mine = state.game.moves.map((x) => x.uci), them = other(myColor());
    const agree = mine.slice(0, theirs.length).every((u, i) => u === theirs[i]);
    if (!agree) return;
    try {
      for (let i = mine.length; i < theirs.length && play.active(); i++) play.move(theirs[i], i === theirs.length - 1 && play.turn() === them && m.left !== null ? Math.max(1, Number(m.left)) : null);
    } catch { return; } // nước không hợp lệ thì bỏ qua
    if (theirs.length <= mine.length && m.left !== null && play.active()) play.setClock(them, Number(m.left));
    if (m.over && play.active() && ['1-0', '0-1', '1/2-1/2'].includes(m.over.score)) play.conclude({ score: m.over.score, reason: clip(m.over.reason, 60) });
    const ply = state.game.moves.length;
    const offered = play.active() && m.offer === ply && s.declined !== ply;
    if (offered && !s.theirOffer) toast(`${s.peer.name} đề nghị hòa.`);
    s.theirOffer = offered;
    if (s.offer === ply && m.declined === ply) { s.offer = null; toast(`${s.peer.name} muốn chơi tiếp.`); }
    if (s.offer === ply && offered) play.conclude({ score: '1/2-1/2', reason: 'thỏa thuận hòa' });
    s.theirRematch = m.rematch === s.started;
    tryRematch();
  }

  // Cả hai cùng muốn thì chủ phòng mở ván mới, đổi màu quân.
  function tryRematch() {
    if (s.role !== 'host' || !s.theirRematch || s.rematch !== s.started) return;
    s.room = { ...s.room, game: s.room.game + 1, hostColor: other(s.room.hostColor) };
    begin();
    send();
  }

  // ---------- Mở và đóng phòng ----------

  async function open(session) {
    await close();
    const release = await holdRoom(`moe-${session.role}-${session.secret}`);
    if (!release) throw new Error('Phòng này đang mở ở một tab khác.');
    const mine = s = { seq: 0, peerSeq: 0, relays: 0, started: null, peer: null, room: null, joined: false, ...session, release };
    const relay = await openRelay({
      secret: mine.secret, me: mine.role, them: mine.role === 'host' ? 'guest' : 'host',
      onMessage: (m) => { if (s === mine) receive(m); },
      onStatus: (n) => { mine.relays = n; if (s === mine) draw(); },
    });
    if (s !== mine) return relay.close();
    mine.relay = relay;
    mine.timer = setInterval(() => {
      send();
      const quiet = mine.peer ? Date.now() - mine.peer.seen : 0;
      if (mine.peer && quiet > AWAY_MS !== !!mine.peer.away) { mine.peer.away = quiet > AWAY_MS; render(); }
      if (mine.peer) mine.peer.claim = quiet > CLAIM_MS;
      draw();
    }, BEAT_MS);
    if (mine.role === 'host' || mine.joined) send();
    draw();
  }

  async function close() {
    if (!s) return;
    const old = s;
    clearInterval(old.timer);
    if (old.relay) {
      old.bye = true;
      if (old.role === 'host' || old.joined) send();
      s = null;
      setTimeout(() => old.relay.close({ forget: true }), 1500); // kịp gửi lời chào trước khi cắt dây
    }
    s = null;
    localStorage.removeItem(`online:${old.role}`);
    old.release();
    draw();
  }

  function resume(record) {
    const elapsed = Date.now() - record.at, session = { ...record };
    delete session.at; delete session.moves; delete session.clock; delete session.over;
    session.peer = record.peer && { ...record.peer, seen: Date.now() };
    const started = record.started;
    session.started = null;
    return open(session).then(() => {
      if (!started || !record.peer) return;
      const turn = record.moves.length % 2 ? 'b' : 'w', clock = record.clock && { ...record.clock };
      if (clock && record.moves.length) clock[turn] = Math.max(1000, clock[turn] - elapsed);
      begin(record.moves, clock);
      send();
    });
  }

  // ---------- Vẽ ----------

  const dots = () => el('div', { className: 'dots', ariaHidden: 'true' }, el('i'), el('i'), el('i'));
  const terms = () => el('div', { className: 'pills' }, el('small', { className: 'pill' }, glyph(s.room.tc ? 'timer' : 'infinity'), tcText(s.room.tc)), el('small', { className: 'pill' }, el('u', { className: `dot ${myColor()}` }), `Bạn cầm ${myColor() === 'w' ? 'Trắng' : 'Đen'}`));

  function waitingBox() {
    const input = el('input', { value: link(), readOnly: true, ariaLabel: 'Link mời' });
    input.onfocus = () => input.select();
    return [
      el('div', { className: 'waiting-faces' }, faceBox(prefs.face, 'large'), dots(), el('div', { className: 'face-box large empty' }, glyph('user'))),
      el('h2', { textContent: s.relays ? 'Đang chờ bạn vào phòng…' : 'Đang mở phòng…' }), terms(),
      el('div', { className: 'link-box' }, glyph('link'), input),
      el('div', { className: 'actions' }, button('Chép link', () => copyText(link(), 'Đã chép link, gửi cho bạn của bạn nhé.'), 'primary', 'copy'),
        navigator.share && button('Chia sẻ…', () => navigator.share({ title: 'Đấu cờ với mình nhé!', url: link() }).catch(() => {}), '', 'send'), button('Hủy', close)),
      el('p', { className: 'muted', textContent: 'Gửi link này qua Zalo, Messenger… Người mở link sẽ vào chơi ngay. Giữ trang này mở.' }),
    ];
  }

  function inviteBox() {
    if (s.full) return [owl('worry'), el('h2', { textContent: 'Phòng này đã đủ hai người.' }), button('Đóng', close)];
    if (!s.room) return [owl('think'), el('h2', { textContent: 'Đang tìm phòng của bạn bạn…' }), dots(), el('p', { className: 'muted', textContent: 'Người mời cần giữ trang của họ mở.' }), button('Hủy', close)];
    if (s.joined) return [art('friends'), el('h2', { textContent: 'Đang vào ván…' }), dots(), button('Hủy', close)];
    return [
      faceBox(s.peer.face, 'giant'), el('h2', { textContent: `${s.peer.name === NOBODY ? 'Một người bạn' : s.peer.name} mời bạn đấu cờ` }), terms(), nameField(),
      el('div', { className: 'actions' }, button('Từ chối', close), button('Vào chơi', () => { s.joined = true; send(); draw(); }, 'primary', 'play')),
    ];
  }

  function draw() {
    const room = $('online-room'), lobby = !!s && !inGame();
    room.hidden = !lobby;
    $('form-play').hidden = lobby;
    // Chỉ vẽ lại khi có thay đổi, để không làm mất chữ đang gõ.
    const view = lobby && JSON.stringify([s.secret, s.role, s.relays > 0, s.room, s.full, s.joined, s.peer?.name, s.peer?.face]);
    if (view !== lobbyView && lobby) room.replaceChildren(...(s.role === 'host' ? waitingBox() : inviteBox()));
    lobbyView = view;

    const bar = $('online-bar');
    bar.hidden = !inGame();
    if (bar.hidden) return;
    const { peer } = s, over = !!state.play.result, rows = [];
    if (peer.gone) rows.push(el('p', { className: 'tip leave' }, glyph('leave'), el('span', { textContent: `${peer.name} đã rời phòng.` })));
    else if (peer.away || !s.relays) rows.push(el('p', { className: 'tip warning' }, glyph('offline'), el('span', { textContent: s.relays ? `${peer.name} mất kết nối, đang chờ quay lại…` : 'Bạn đang mất mạng, đang nối lại…' })));
    if (!over && (peer.claim || peer.gone)) rows.push(button('Kết thúc: đối thủ bỏ ván', () => { play.conclude({ score: myColor() === 'w' ? '1-0' : '0-1', reason: 'đối thủ bỏ ván' }); send(); }));
    if (s.theirOffer) rows.push(el('div', { className: 'offer' }, glyph('handshake'), el('span', { textContent: `${peer.name} đề nghị hòa` }),
      button('Từ chối', () => { s.declined = state.game.moves.length; s.theirOffer = false; send(); draw(); }), button('Đồng ý', () => { play.conclude({ score: '1/2-1/2', reason: 'thỏa thuận hòa' }); send(); }, 'primary')));
    if (over && s.theirRematch && s.rematch !== s.started) rows.push(el('div', { className: 'offer' }, glyph('redo'), el('span', { textContent: `${peer.name} muốn đấu lại` }), button('Đồng ý', rematch, 'primary')));
    if (over && s.rematch === s.started && !peer.gone) rows.push(el('p', { className: 'tip' }, glyph('hourglass'), el('span', { textContent: 'Đã mời đấu lại, đang chờ trả lời…' })));
    rows.push(el('div', { className: 'emote-title' }, faceBox(peer.face, 'large'), el('b', { textContent: `Nhắn ${peer.name}` })), el('div', { className: 'chips emotes' }, ...EMOTES.map((text) => button(text, () => { s.emote = { n: Date.now(), text }; send(); if (prefs.chat) say(text, true); else toast(`Đã gửi: ${text}`); }))));
    bar.replaceChildren(...rows);
  }

  function rematch() {
    s.rematch = s.started;
    tryRematch();
    send();
    draw();
  }

  return {
    draw, send, close, rematch,
    active: () => !!s,
    inGame,
    peer: () => s?.peer ?? null,
    host: ({ tc, color }) => open({ role: 'host', secret: newSecret(), id: newSecret(), room: { tc, hostColor: color, game: 1 } }),
    // Mở link mời. Mở lại link đã vào trước đó thì về đúng ván cũ.
    async join(secret) {
      const record = savedRoom('guest');
      if (record?.secret === secret && Date.now() - record.at < KEEP_MS) return resume(record);
      return open({ role: 'guest', secret, id: newSecret() });
    },
    // Tải lại trang giữa chừng: tự vào lại phòng. Trả về true nếu có phòng để vào.
    async restore() {
      for (const role of ['host', 'guest']) {
        const record = savedRoom(role);
        if (!record || Date.now() - record.at > KEEP_MS || record.over) continue;
        try { await resume(record); return true; } catch { /* đang mở ở tab khác */ }
      }
      return false;
    },
    offerDraw() {
      if (s.theirOffer) { play.conclude({ score: '1/2-1/2', reason: 'thỏa thuận hòa' }); send(); return; }
      s.offer = state.game.moves.length;
      send();
      toast('Đã đề nghị hòa.');
    },
  };
}
