// Bàn cờ 0x88: ô = hàng*16 + cột (a1 = 0, h1 = 7, a8 = 112, h8 = 119).
// Quân: loại (1..6 = P,N,B,R,Q,K) | màu << 3 (trắng 0, đen 1). 0 = ô trống.
// Nước đi: số nguyên 32 bit = từ(7) | đến(7) << 7 | phong(3) << 14 | cờ << 17.

export const WHITE = 0;
export const BLACK = 1;
export const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
export const F_CAP = 1, F_EP = 2, F_CASTLE = 4, F_DOUBLE = 8;
export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export const mk = (from, to, promo = 0, flags = 0) => from | (to << 7) | (promo << 14) | (flags << 17);

const PIECE_CHARS = 'pnbrqk';
const PROMOS = [Q, R, B, N];
const KNIGHT = [14, 18, 31, 33, -14, -18, -31, -33];
const KING = [1, -1, 16, -16, 15, 17, -15, -17];
const DIAG = [15, 17, -15, -17];
const ORTH = [1, -1, 16, -16];

// Hướng đi theo loại quân; quân trượt thì đi tiếp theo hướng đó cho tới khi bị chặn.
const DIRS = [null, null, KNIGHT, DIAG, ORTH, [...DIAG, ...ORTH], KING];
const SLIDES = [false, false, false, true, true, true, false];

// Theo màu: hướng tiến của tốt, hàng xuất phát, hàng ngay trước khi phong cấp.
const FORWARD = [16, -16];
const START_RANK = [1, 6];
const PROMO_RANK = [6, 1];

// Quyền nhập thành: 1 = trắng O-O, 2 = trắng O-O-O, 4 = đen O-O, 8 = đen O-O-O.
const CASTLE_CHARS = 'KQkq';
const castleRule = (bit, king, to, rook, empty, safe) => ({ bit, king, to, rook, empty, safe });
const CASTLES = [
  [castleRule(1, 4, 6, 7, [5, 6], [4, 5, 6]), castleRule(2, 4, 2, 0, [3, 2, 1], [4, 3, 2])],
  [castleRule(4, 116, 118, 119, [117, 118], [116, 117, 118]), castleRule(8, 116, 114, 112, [115, 114, 113], [116, 115, 114])],
];
const CASTLE_MASK = new Int8Array(128).fill(15);
for (const { bit, king, rook } of CASTLES.flat()) {
  CASTLE_MASK[king] &= ~bit;
  CASTLE_MASK[rook] &= ~bit;
}

// Zobrist (hai nửa 32 bit), dãy giả ngẫu nhiên cố định để kết quả lặp lại được.
let seed = 0x2545f491;
function rnd() {
  seed ^= seed << 13;
  seed ^= seed >>> 17;
  seed ^= seed << 5;
  return seed | 0;
}
const mkKeys = (n) => Int32Array.from({ length: n }, rnd);
const PHI = mkKeys(16 * 128), PLO = mkKeys(16 * 128);
const CHI = mkKeys(16), CLO = mkKeys(16);
const EHI = mkKeys(8), ELO = mkKeys(8);
const SIDE_HI = rnd(), SIDE_LO = rnd();

const STACK = 8192;

const squareName = (s) => String.fromCharCode(97 + (s & 7)) + ((s >> 4) + 1);
const parseSquare = (name) => (name.charCodeAt(0) - 97) + (+name[1] - 1) * 16;
const pieceChar = (p) => {
  const ch = PIECE_CHARS[(p & 7) - 1];
  return p >> 3 ? ch : ch.toUpperCase();
};
const isMinorOrMajor = (p) => (p & 7) > P && (p & 7) < K;

// Tốt tới hàng cuối thì sinh đủ bốn kiểu phong cấp.
function addPawnMove(moves, from, to, promoting, flags) {
  if (!promoting) moves.push(mk(from, to, 0, flags));
  else for (let i = 0; i < 4; i++) moves.push(mk(from, to, PROMOS[i], flags));
}

// Vị trí xe trước và sau khi nhập thành, suy ra từ nước đi của vua.
const rookFrom = (from, to) => (to > from ? from + 3 : from - 4);
const rookTo = (from, to) => (to > from ? from + 1 : from - 1);

export class Position {
  constructor(fen = START_FEN) {
    this.sq = new Int8Array(128);
    this.kingSq = [0, 0];
    this.npm = [0, 0]; // số quân không phải tốt/vua mỗi bên (để biết có được nước null không)
    this.uMove = new Int32Array(STACK);
    this.uCap = new Int32Array(STACK);
    this.uCastle = new Int32Array(STACK);
    this.uEp = new Int32Array(STACK);
    this.uHalf = new Int32Array(STACK);
    this.uHi = new Int32Array(STACK);
    this.uLo = new Int32Array(STACK);
    this.setFen(fen);
  }

  setFen(fen) {
    const [placement, side, castling = '-', ep = '-', half, full] = fen.trim().split(/\s+/);
    if (side === undefined) throw new Error('FEN không hợp lệ');
    this.placePieces(placement);
    this.side = side === 'b' ? BLACK : WHITE;
    this.castle = [...CASTLE_CHARS].reduce((bits, ch, i) => (castling.includes(ch) ? bits | (1 << i) : bits), 0);
    this.ep = ep.length === 2 ? parseSquare(ep) : -1;
    this.half = +half || 0;
    this.full = +full || 1;
    this.n = 0;
    this.computeHash();
  }

  placePieces(placement) {
    this.sq.fill(0);
    this.npm[0] = this.npm[1] = 0;
    let kings = 0;
    placement.split('/').forEach((row, i) => {
      const r = 7 - i;
      let f = 0;
      for (const ch of row) {
        if (ch >= '1' && ch <= '8') { f += +ch; continue; }
        const type = PIECE_CHARS.indexOf(ch.toLowerCase()) + 1;
        if (!type || r < 0 || f > 7) throw new Error('FEN không hợp lệ');
        const color = ch === ch.toLowerCase() ? BLACK : WHITE;
        const s = r * 16 + f++;
        this.sq[s] = type | (color << 3);
        if (type === K) { this.kingSq[color] = s; kings |= 1 << color; }
        else if (type !== P) this.npm[color]++;
      }
    });
    if (kings !== 3) throw new Error('FEN phải có đủ một vua mỗi bên');
  }

  // Bật/tắt khóa Zobrist của một quân trên một ô.
  togglePiece(p, s) {
    this.hi ^= PHI[(p << 7) | s];
    this.lo ^= PLO[(p << 7) | s];
  }

  // Bật/tắt khóa của quyền nhập thành và ô bắt tốt qua đường hiện tại.
  toggleState() {
    this.hi ^= CHI[this.castle];
    this.lo ^= CLO[this.castle];
    if (this.ep < 0) return;
    this.hi ^= EHI[this.ep & 7];
    this.lo ^= ELO[this.ep & 7];
  }

  toggleSide() {
    this.hi ^= SIDE_HI;
    this.lo ^= SIDE_LO;
  }

  computeHash() {
    this.hi = 0;
    this.lo = 0;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; }
      if (this.sq[s]) this.togglePiece(this.sq[s], s);
    }
    if (this.side === BLACK) this.toggleSide();
    this.toggleState();
  }

  fen() {
    const rows = [];
    for (let r = 7; r >= 0; r--) {
      const row = Array.from(this.sq.subarray(r * 16, r * 16 + 8), (p) => (p ? pieceChar(p) : '1')).join('');
      rows.push(row.replace(/1+/g, (run) => run.length));
    }
    const castling = [...CASTLE_CHARS].filter((_, i) => this.castle & (1 << i)).join('') || '-';
    const ep = this.ep >= 0 ? squareName(this.ep) : '-';
    return `${rows.join('/')} ${this.side ? 'b' : 'w'} ${castling} ${ep} ${this.half} ${this.full}`;
  }

  // Ô s có bị bên `by` tấn công không. Được gọi sau mỗi nước đi nên viết liền một khối cho nhanh.
  attacked(s, by) {
    const sq = this.sq;
    const c = by << 3;
    const behind = s - FORWARD[by]; // tốt tấn công đứng chéo phía sau ô này
    if (!((behind - 1) & 0x88) && sq[behind - 1] === (P | c)) return true;
    if (!((behind + 1) & 0x88) && sq[behind + 1] === (P | c)) return true;
    for (let i = 0; i < 8; i++) {
      let t = s + KNIGHT[i];
      if (!(t & 0x88) && sq[t] === (N | c)) return true;
      t = s + KING[i];
      if (!(t & 0x88) && sq[t] === (K | c)) return true;
    }
    for (let i = 0; i < 4; i++) {
      for (let t = s + DIAG[i]; !(t & 0x88); t += DIAG[i]) {
        const p = sq[t];
        if (!p) continue;
        if (p === (B | c) || p === (Q | c)) return true;
        break;
      }
      for (let t = s + ORTH[i]; !(t & 0x88); t += ORTH[i]) {
        const p = sq[t];
        if (!p) continue;
        if (p === (R | c) || p === (Q | c)) return true;
        break;
      }
    }
    return false;
  }

  inCheck() {
    return this.attacked(this.kingSq[this.side], this.side ^ 1);
  }

  // Sinh nước đi giả hợp lệ (có thể để vua bị chiếu; makeMove sẽ loại). capsOnly: chỉ ăn quân và phong cấp.
  generate(capsOnly = false) {
    const moves = [];
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = this.sq[s];
      if (!p || (p >> 3) !== this.side) continue;
      const type = p & 7;
      if (type === P) {
        this.genPawn(s, capsOnly, moves);
        continue;
      }
      this.genPiece(s, type, capsOnly, moves);
      if (type === K && !capsOnly) this.genCastle(s, moves);
    }
    return moves;
  }

  genPawn(s, capsOnly, moves) {
    const us = this.side;
    const rank = s >> 4;
    const forward = FORWARD[us];
    const promoting = rank === PROMO_RANK[us];
    const sq = this.sq;
    const one = s + forward;
    if (sq[one] === 0 && (promoting || !capsOnly)) {
      addPawnMove(moves, s, one, promoting, 0);
      if (rank === START_RANK[us] && sq[one + forward] === 0) moves.push(mk(s, one + forward, 0, F_DOUBLE));
    }
    for (let d = -1; d <= 1; d += 2) {
      const to = one + d;
      if (to & 0x88) continue;
      const target = sq[to];
      if (target && (target >> 3) !== us) addPawnMove(moves, s, to, promoting, F_CAP);
      else if (!target && to === this.ep) moves.push(mk(s, to, 0, F_EP | F_CAP));
    }
  }

  genPiece(s, type, capsOnly, moves) {
    const sq = this.sq, us = this.side;
    const dirs = DIRS[type], slides = SLIDES[type];
    for (let i = 0; i < dirs.length; i++) {
      for (let to = s + dirs[i]; !(to & 0x88); to += dirs[i]) {
        const target = sq[to];
        if (target) {
          if ((target >> 3) !== us) moves.push(mk(s, to, 0, F_CAP));
          break;
        }
        if (!capsOnly) moves.push(mk(s, to));
        if (!slides) break;
      }
    }
  }

  genCastle(s, moves) {
    const enemy = this.side ^ 1;
    const rookPiece = R | (this.side << 3);
    for (const { bit, king, to, rook, empty, safe } of CASTLES[this.side]) {
      const allowed = s === king && (this.castle & bit) && this.sq[rook] === rookPiece
        && empty.every((e) => !this.sq[e])
        && !safe.some((e) => this.attacked(e, enemy));
      if (allowed) moves.push(mk(king, to, 0, F_CASTLE));
    }
  }

  // Ghi lại trạng thái hiện tại để hoàn tác được.
  saveState(move) {
    const n = this.n++;
    this.uMove[n] = move;
    this.uCap[n] = 0;
    this.uCastle[n] = this.castle;
    this.uEp[n] = this.ep;
    this.uHalf[n] = this.half;
    this.uHi[n] = this.hi;
    this.uLo[n] = this.lo;
  }

  restoreState() {
    const n = this.n;
    this.castle = this.uCastle[n];
    this.ep = this.uEp[n];
    this.half = this.uHalf[n];
    this.hi = this.uHi[n];
    this.lo = this.uLo[n];
  }

  // Đi một nước. Trả về false (và tự hoàn tác) nếu nước đó để vua mình bị chiếu.
  makeMove(m) {
    const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, flags = m >> 17;
    const sq = this.sq, us = this.side;
    const piece = sq[from];
    this.saveState(m);
    this.toggleState(); // gỡ khóa cũ, gắn lại sau khi cập nhật

    const capSq = flags & F_EP ? to - FORWARD[us] : to;
    const captured = sq[capSq];
    if (captured) {
      sq[capSq] = 0;
      this.togglePiece(captured, capSq);
      if (isMinorOrMajor(captured)) this.npm[captured >> 3]--;
      this.uCap[this.n - 1] = captured;
    }

    const placed = promo ? promo | (us << 3) : piece;
    if (promo) this.npm[us]++;
    sq[from] = 0;
    sq[to] = placed;
    this.togglePiece(piece, from);
    this.togglePiece(placed, to);

    if (flags & F_CASTLE) {
      const rf = rookFrom(from, to), rt = rookTo(from, to);
      const rook = sq[rf];
      sq[rf] = 0;
      sq[rt] = rook;
      this.togglePiece(rook, rf);
      this.togglePiece(rook, rt);
    }
    if ((piece & 7) === K) this.kingSq[us] = to;

    this.ep = flags & F_DOUBLE ? (from + to) >> 1 : -1;
    this.castle &= CASTLE_MASK[from] & CASTLE_MASK[to];
    this.half = (piece & 7) === P || captured ? 0 : this.half + 1;
    this.full += us; // chỉ tăng sau lượt của đen (BLACK = 1)
    this.side = us ^ 1;
    this.toggleSide();
    this.toggleState();

    if (!this.attacked(this.kingSq[us], us ^ 1)) return true;
    this.unmakeMove();
    return false;
  }

  unmakeMove() {
    const n = --this.n;
    const m = this.uMove[n];
    const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, flags = m >> 17;
    const sq = this.sq;
    const us = (this.side ^= 1);
    const captured = this.uCap[n];
    const piece = promo ? P | (us << 3) : sq[to];
    if (promo) this.npm[us]--;

    sq[from] = piece;
    sq[to] = 0;
    if (captured) {
      sq[flags & F_EP ? to - FORWARD[us] : to] = captured;
      if (isMinorOrMajor(captured)) this.npm[captured >> 3]++;
    }
    if (flags & F_CASTLE) {
      const rf = rookFrom(from, to), rt = rookTo(from, to);
      sq[rf] = sq[rt];
      sq[rt] = 0;
    }
    if ((piece & 7) === K) this.kingSq[us] = from;
    this.full -= us;
    this.restoreState();
  }

  makeNull() {
    this.saveState(0);
    this.toggleState();
    this.ep = -1;
    this.toggleState();
    this.toggleSide();
    this.side ^= 1;
    this.half = 0;
  }

  unmakeNull() {
    this.n--;
    this.side ^= 1;
    this.restoreState();
  }

  // Thế cờ hiện tại đã xuất hiện trước đó (kể từ nước không thể đảo ngược gần nhất).
  isRepetition() {
    const lim = Math.max(0, this.n - this.half);
    for (let i = this.n - 2; i >= lim; i -= 2) {
      if (this.uHi[i] === this.hi && this.uLo[i] === this.lo) return true;
    }
    return false;
  }

  hasNonPawn(side) {
    return this.npm[side] > 0;
  }

  legalMoves() {
    return this.generate().filter((m) => {
      const legal = this.makeMove(m);
      if (legal) this.unmakeMove();
      return legal;
    });
  }

  toUci(m) {
    const promo = (m >> 14) & 7;
    return squareName(m & 127) + squareName((m >> 7) & 127) + (promo ? PIECE_CHARS[promo - 1] : '');
  }

  // Đổi chuỗi "e2e4"/"e7e8q" thành nước đi hợp lệ trong thế hiện tại; 0 nếu không có.
  parseMove(str) {
    return this.legalMoves().find((m) => this.toUci(m) === str) ?? 0;
  }

  perft(depth) {
    if (depth === 0) return 1;
    let nodes = 0;
    for (const m of this.generate()) {
      if (!this.makeMove(m)) continue;
      nodes += depth === 1 ? 1 : this.perft(depth - 1);
      this.unmakeMove();
    }
    return nodes;
  }

  divide(depth) {
    const out = {};
    for (const m of this.generate()) {
      if (!this.makeMove(m)) continue;
      out[this.toUci(m)] = depth <= 1 ? 1 : this.perft(depth - 1);
      this.unmakeMove();
    }
    return out;
  }

  toString() {
    let out = '';
    for (let r = 7; r >= 0; r--) {
      const row = Array.from(this.sq.subarray(r * 16, r * 16 + 8), (p) => (p ? pieceChar(p) : '.'));
      out += `${r + 1}  ${row.join(' ')} \n`;
    }
    return out + '   a b c d e f g h\n';
  }
}
