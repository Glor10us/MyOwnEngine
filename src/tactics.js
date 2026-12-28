// Nhận diện đòn chiến thuật bằng luật hình học trên bàn cờ, không cần tìm kiếm sâu.
import { Position, F_CAP, F_CASTLE, F_EP } from './board.js';

export const THEMES = {
  mate: 'Chiếu hết',
  backrank: 'Chiếu hết hàng cuối',
  fork: 'Đòn đôi',
  pin: 'Ghim quân',
  skewer: 'Xiên quân',
  discovered: 'Tấn công mở',
  doublecheck: 'Chiếu đôi',
  removal: 'Loại quân bảo vệ',
  trapped: 'Bắt quân hết đường',
  hanging: 'Quân treo',
  sacrifice: 'Thí quân',
  promotion: 'Phong cấp',
};

const NAMES = ['', 'tốt', 'mã', 'tượng', 'xe', 'hậu', 'vua'];
const VAL = [0, 100, 320, 330, 500, 900, 10000];
const JUMPS = [14, 18, 31, 33, -14, -18, -31, -33];
const LINES = [15, 17, -15, -17, 1, -1, 16, -16]; // 4 hướng chéo, rồi 4 hướng thẳng
const LEAST = 100; // lời ít nhất bằng một tốt mới đáng nói

export const nameOf = (s) => String.fromCharCode(97 + (s & 7)) + ((s >> 4) + 1);
const pieceAt = (b, s) => `${NAMES[b[s] & 7]} ${nameOf(s)}`;
const slidesOn = (type, dir) => type === 5 || type === (dir < 4 ? 3 : 4);
const enemy = (side) => side ^ 1;
const occupied = function* (b, side) {
  for (let s = 0; s < 128; s++) if (!(s & 0x88) && b[s] && (b[s] >> 3) === side) yield s;
};

// Quân đầu tiên gặp trên tia từ `s` theo hướng `step`; -1 nếu ra khỏi bàn.
function firstOn(b, s, step) {
  for (let t = s + step; !(t & 0x88); t += step) if (b[t]) return t;
  return -1;
}

// Các quân của `side` đang nhắm vào ô `to`.
export function attackersOf(b, to, side) {
  const out = [];
  const c = side << 3, back = to - (side ? -16 : 16);
  for (const s of [back - 1, back + 1]) if (!(s & 0x88) && b[s] === (1 | c)) out.push(s);
  for (const j of JUMPS) if (!((to + j) & 0x88) && b[to + j] === (2 | c)) out.push(to + j);
  LINES.forEach((step, i) => {
    const s = firstOn(b, to, step);
    if (s < 0 || (b[s] >> 3) !== side) return;
    if (slidesOn(b[s] & 7, i) || (s === to + step && (b[s] & 7) === 6)) out.push(s);
  });
  return out;
}

// Quân bị ghim vào vua: ô quân -> tập ô nó vẫn được phép tới (trên đường ghim).
function kingPins(b, kings) {
  const pins = new Map();
  for (const side of [0, 1]) {
    LINES.forEach((step, i) => {
      const own = firstOn(b, kings[side], step);
      if (own < 0 || (b[own] >> 3) !== side) return;
      const far = firstOn(b, own, step);
      if (far < 0 || (b[far] >> 3) === side || !slidesOn(b[far] & 7, i)) return;
      const line = new Set();
      for (let s = kings[side] + step; s !== far + step; s += step) line.add(s);
      pins.set(own, line);
    });
  }
  return pins;
}

// Lời nhiều nhất khi `side` khởi đầu chuỗi ăn quân ở ô `to` (0 nếu không nên ăn).
function gainAt(b, to, side, pins) {
  let from = -1;
  const list = attackersOf(b, to, side);
  for (const s of list) {
    if (pins.has(s) && !pins.get(s).has(to)) continue;
    if (from < 0 || (b[s] & 7) < (b[from] & 7)) from = s;
  }
  if (from < 0) return 0;
  const moving = b[from], victim = b[to];
  if ((moving & 7) === 6) {
    b[from] = 0;
    const guarded = attackersOf(b, to, enemy(side)).length > 0;
    b[from] = moving;
    if (guarded) return 0;
  }
  b[from] = 0;
  b[to] = moving;
  const gain = Math.max(0, VAL[victim & 7] - gainAt(b, to, enemy(side), pins));
  b[from] = moving;
  b[to] = victim;
  return gain;
}

export function mateInOne(pos) {
  for (const m of pos.legalMoves()) {
    pos.makeMove(m);
    const mate = pos.inCheck() && !pos.legalMoves().length;
    pos.unmakeMove();
    if (mate) return m;
  }
  return 0;
}

// Đòn hình học do bên `by` đang có trên bàn. Mỗi mục: { type, by, weight, squares, arrows, text }.
function motifsOf(pos, by) {
  const b = pos.sq, foe = enemy(by), out = [];
  const pins = kingPins(b, pos.kingSq);
  const gain = (s) => gainAt(b, s, by, pins);
  const safe = (s) => gainAt(b, s, foe, pins) === 0;
  const add = (type, weight, squares, arrows, text) => out.push({
    type, by, weight, text, squares: squares.map(nameOf), arrows: arrows.map(([f, t]) => nameOf(f) + nameOf(t)),
  });

  const forked = new Set();
  for (const s of occupied(b, by)) {
    const type = b[s] & 7;
    if (type === 6) continue;

    // Đòn đôi: một quân an toàn cùng lúc dọa hai mục tiêu đáng giá.
    if (safe(s)) {
      const targets = [...occupied(b, foe)].filter((t) => {
        if (!attackersOf(b, t, by).includes(s) || (pins.has(s) && !pins.get(s).has(t))) return false;
        return VAL[b[t] & 7] > VAL[type] + 50 || !attackersOf(b, t, foe).some((d) => d !== t);
      });
      targets.sort((x, y) => VAL[b[y] & 7] - VAL[b[x] & 7]);
      // Tốt không được bảo vệ chỉ tính là mục tiêu phụ, đi kèm một quân lớn hơn.
      if (targets.length > 1 && (b[targets[0]] & 7) > 1) {
        const minor = (b[targets[1]] & 7) === 1;
        targets.forEach((t) => forked.add(t));
        add('fork', minor ? 140 : 200 + VAL[b[targets[1]] & 7], [s, ...targets], targets.map((t) => [s, t]),
          `${pieceAt(b, s)} tấn công cùng lúc ${targets.map((t) => pieceAt(b, t)).join(' và ')}`);
      }
    }
    if (type < 3) continue;

    LINES.forEach((step, i) => {
      if (!slidesOn(type, i)) return;
      const near = firstOn(b, s, step);
      if (near < 0) return;
      const far = firstOn(b, near, step);
      if (far < 0 || (b[far] >> 3) !== foe) return;
      const nearVal = VAL[b[near] & 7], farVal = VAL[b[far] & 7], own = VAL[type];
      if ((b[near] >> 3) === by) {
        // Quân mình che đường: nhấc đi là mở đòn vào vua hoặc quân đắt hơn.
        if ((b[near] & 7) > 1 && farVal > own + 50 && safe(s)) {
          add('discovered', 60 + (farVal >= 900 ? 40 : 0), [s, near, far], [[s, far]],
            `${pieceAt(b, near)} rời đi sẽ mở đường cho ${pieceAt(b, s)} tấn công ${pieceAt(b, far)}`);
        }
        return;
      }
      if (!safe(s)) return;
      if ((b[near] & 7) > 1 && farVal > nearVal && (farVal > own + 50)) {
        const absolute = farVal === 10000;
        add('pin', (absolute ? 150 : 90) + nearVal / 10, [s, near, far], [[s, far]],
          `${pieceAt(b, near)} bị ${pieceAt(b, s)} ghim vào ${pieceAt(b, far)}${absolute ? ', không được rời khỏi đường ghim' : ''}`);
      } else if (nearVal > own + 50 && farVal < nearVal && (b[far] & 7) > 1
        && (farVal > own + 50 || !attackersOf(b, far, foe).length)) {
        add('skewer', 180 + farVal / 5, [s, near, far], [[s, far]],
          `${pieceAt(b, s)} xiên ${pieceAt(b, near)}: quân này tránh thì mất ${pieceAt(b, far)}`);
      }
    });
  }

  for (const t of occupied(b, foe)) {
    if ((b[t] & 7) === 6 || forked.has(t)) continue;
    const won = gain(t);
    if (won < LEAST) continue;
    const hitters = attackersOf(b, t, by).filter((s) => !pins.has(s) || pins.get(s).has(t));
    const free = !attackersOf(b, t, foe).length;
    add('hanging', won, [t], hitters.map((s) => [s, t]),
      free ? `${pieceAt(b, t)} đang bị treo, không quân nào bảo vệ` : `${pieceAt(b, t)} bị tấn công mà bảo vệ chưa đủ`);
  }
  return out;
}

// Vua kẹt sau hàng tốt của chính mình, không xe hay hậu nào giữ hàng cuối.
function weakBackRank(pos, side) {
  const b = pos.sq, king = pos.kingSq[side], home = side ? 7 : 0, up = side ? -16 : 16;
  if (king >> 4 !== home) return false;
  for (const d of [-1, 0, 1]) {
    const s = king + up + d;
    if (!(s & 0x88) && !(b[s] && (b[s] >> 3) === side)) return false;
  }
  let heavy = false;
  for (const s of occupied(b, enemy(side))) heavy ||= (b[s] & 7) === 4 || (b[s] & 7) === 5;
  if (!heavy) return false;
  for (const s of occupied(b, side)) if (s >> 4 === home && ((b[s] & 7) === 4 || (b[s] & 7) === 5)) return false;
  return true;
}

const cache = new Map();

// Mọi đòn đang hiện diện ở thế `fen`, quan trọng nhất trước.
export function tacticsIn(fen) {
  if (cache.has(fen)) return cache.get(fen);
  const pos = new Position(fen);
  const side = pos.side, out = [...motifsOf(pos, 0), ...motifsOf(pos, 1)];
  const mate = (m, by, text) => {
    const from = nameOf(m & 127), to = nameOf((m >> 7) & 127);
    out.push({ type: 'mate', by, weight: 5000, squares: [to], arrows: [from + to], text });
  };
  const now = mateInOne(pos);
  if (now) mate(now, side, 'có nước chiếu hết ngay');
  if (!pos.inCheck()) {
    pos.makeNull();
    const threat = mateInOne(pos);
    pos.unmakeNull();
    if (threat) mate(threat, enemy(side), `dọa chiếu hết ở ${nameOf((threat >> 7) & 127)}`);
  }
  for (const c of [0, 1]) {
    if (weakBackRank(pos, c)) {
      out.push({ type: 'backrank', by: enemy(c), weight: 70, squares: [nameOf(pos.kingSq[c])], arrows: [],
        text: `vua ${nameOf(pos.kingSq[c])} kẹt sau hàng tốt, dễ bị chiếu hết ở hàng cuối` });
    }
  }
  out.sort((x, y) => y.weight - x.weight);
  if (cache.size > 400) cache.clear();
  cache.set(fen, out);
  return out;
}

// Đòn mà riêng nước `uci` tạo ra: [{ type, text }], quan trọng nhất trước.
export function moveTactics(fen, uci) {
  const pos = new Position(fen);
  const m = pos.parseMove(uci);
  if (!m) return [];
  const us = pos.side, foe = enemy(us), b = pos.sq;
  const from = m & 127, to = (m >> 7) & 127, flags = m >> 17, promo = (m >> 14) & 7;
  const capSq = flags & F_EP ? to - (us ? -16 : 16) : to;
  const victim = flags & F_CAP ? b[capSq] & 7 : 0;
  const mover = b[from] & 7;
  const pinsBefore = kingPins(b, pos.kingSq);
  const gainBefore = new Map([...occupied(b, foe)].map((s) => [s, (b[s] & 7) === 6 ? 0 : gainAt(b, s, us, pinsBefore)]));
  const guarded = victim ? [...occupied(b, foe)].filter((s) => s !== capSq && (b[s] & 7) > 1 && (b[s] & 7) < 6 && attackersOf(b, s, foe).includes(capSq)) : [];
  const before = new Set(motifsOf(pos, us).map((t) => t.type + t.squares.join()));
  const captureGain = victim ? gainBefore.get(capSq) : 0;
  const victimText = victim ? pieceAt(b, capSq) : '';

  pos.makeMove(m);
  const out = [];
  const add = (type, text) => { if (!out.some((t) => t.type === type)) out.push({ type, text }); };
  const pins = kingPins(b, pos.kingSq);
  const king = pos.kingSq[foe];
  const checkers = attackersOf(b, king, us);
  const replies = pos.legalMoves();
  const mate = checkers.length > 0 && !replies.length;
  const lost = gainAt(b, to, foe, pins);

  if (mate) {
    const homeRank = foe ? 7 : 0, up = foe ? -16 : 16;
    const boxed = king >> 4 === homeRank && to >> 4 === homeRank && [-1, 0, 1].every((d) => (king + up + d) & 0x88 || (b[king + up + d] >> 3 === foe && b[king + up + d]));
    if (boxed) add('backrank', 'chiếu hết trên hàng cuối, vua bị chính hàng tốt của mình nhốt lại');
    add('mate', 'chiếu hết');
  }
  if (checkers.length > 1) add('doublecheck', 'chiếu bằng hai quân cùng lúc, buộc vua phải chạy');
  else if (checkers.length === 1 && checkers[0] !== to && !(flags & F_CASTLE)) add('discovered', `mở đường cho ${pieceAt(b, checkers[0])} chiếu vua`);
  if (!mate) {
    for (const t of motifsOf(pos, us)) {
      if (before.has(t.type + t.squares.join())) continue;
      // Đòn đôi, ghim, xiên phải do chính quân vừa đi tạo ra.
      if (['fork', 'pin', 'skewer'].includes(t.type) && t.squares[0] === nameOf(to)) add(t.type, t.text);
    }
    for (const s of occupied(b, foe)) {
      if ((b[s] & 7) < 2 || (b[s] & 7) === 6) continue;
      const won = gainAt(b, s, us, pins);
      if (won < 200 || (gainBefore.get(s) ?? 0) >= won) continue;
      const opener = attackersOf(b, s, us).find((a) => a !== to && LINES.some((step) => {
        for (let t = a + step; !(t & 0x88); t += step) { if (t === from) return firstOn(b, a, step) === s; }
        return false;
      }));
      if (opener !== undefined) add('discovered', `mở đường cho ${pieceAt(b, opener)} tấn công ${pieceAt(b, s)}`);
      if (guarded.includes(s)) add('removal', `loại quân đang bảo vệ ${pieceAt(b, s)}`);
      // Hết đường: mọi nước của quân bị dọa đều vẫn mất quân.
      const escapes = replies.filter((r) => (r & 127) === s);
      const stuck = !checkers.length && attackersOf(b, s, us).includes(to) && escapes.every((r) => {
        pos.makeMove(r);
        const t = (r >> 7) & 127, taken = pos.uCap[pos.n - 1] & 7;
        const bad = gainAt(b, t, us, kingPins(b, pos.kingSq)) - VAL[taken] >= 200;
        pos.unmakeMove();
        return bad;
      });
      if (stuck && lost === 0) add('trapped', `${pieceAt(b, s)} bị dọa mà không còn ô an toàn để chạy`);
    }
  }
  if (promo) add('promotion', `phong cấp thành ${NAMES[promo]}`);
  if (lost - (victim ? VAL[victim] : 0) >= 200 && mover !== 6) add('sacrifice', `chủ động bỏ ${NAMES[b[to] & 7]} ở ${nameOf(to)}`);
  else if (captureGain >= 200) add('hanging', `ăn được ${victimText} mà không phải trả giá tương xứng`);
  return out;
}

// Đòn chủ đạo của biến chính: nhìn nước đầu, nếu yên lặng thì nhìn nước tiếp theo của cùng bên.
export function lineTactics(fen, pv) {
  const first = moveTactics(fen, pv[0]);
  if (first.some((t) => t.type !== 'sacrifice' && t.type !== 'hanging') || pv.length < 3) return first;
  const pos = new Position(fen);
  for (const uci of pv.slice(0, 2)) {
    const m = pos.parseMove(uci);
    if (!m) return first;
    pos.makeMove(m);
  }
  return [...moveTactics(pos.fen(), pv[2]).filter((t) => t.type !== 'hanging' && t.type !== 'sacrifice'), ...first];
}
