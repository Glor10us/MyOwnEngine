// Đọc PGN và ký hiệu SAN ("Nf3", "O-O", "exd5"). Chạy được cả trong Node lẫn trình duyệt.
import { Position, START_FEN, K, F_CAP, F_CASTLE } from './board.js';

const LETTER = ['', '', 'N', 'B', 'R', 'Q', 'K'];
const file = (s) => String.fromCharCode(97 + (s & 7));
const square = (s) => file(s) + ((s >> 4) + 1);

// SAN chưa có hậu tố +/#. `legal` là danh sách nước hợp lệ của thế hiện tại.
function sanBase(pos, m, legal) {
  const from = m & 127, to = (m >> 7) & 127, promo = (m >> 14) & 7, fl = m >> 17;
  if (fl & F_CASTLE) return to > from ? 'O-O' : 'O-O-O';
  const type = pos.sq[from] & 7;
  const cap = fl & F_CAP ? 'x' : '';
  if (type === 1) return (cap ? file(from) + cap : '') + square(to) + (promo ? '=' + LETTER[promo] : '');
  let dis = '';
  if (type !== K) {
    const rivals = legal.filter((o) => o !== m && ((o >> 7) & 127) === to && (pos.sq[o & 127] & 7) === type);
    if (rivals.length) {
      if (!rivals.some((o) => (o & 7) === (from & 7))) dis = file(from);
      else if (!rivals.some((o) => ((o & 127) >> 4) === (from >> 4))) dis = String((from >> 4) + 1);
      else dis = square(from);
    }
  }
  return LETTER[type] + dis + cap + square(to);
}

export function toSan(pos, m, legal = pos.legalMoves()) {
  let san = sanBase(pos, m, legal);
  pos.makeMove(m);
  if (pos.inCheck()) san += pos.legalMoves().length ? '+' : '#';
  pos.unmakeMove();
  return san;
}

const normalize = (s) => s.replace(/0/g, 'O').replace(/[+#!?=]/g, '');

// Nước đi ứng với chuỗi SAN trong thế hiện tại; 0 nếu không hợp lệ.
export function parseSan(pos, san) {
  const want = normalize(san);
  const legal = pos.legalMoves();
  const exact = legal.find((m) => normalize(sanBase(pos, m, legal)) === want);
  if (exact) return exact;
  // Có phần mềm ghi thừa cột/hàng xuất phát ("Nge7" dù mã kia đang bị ghim): vẫn nhận nếu chỉ khớp một nước.
  const p = want.match(/^([NBRQK])([a-h]?)([1-8]?)x?([a-h][1-8])$/);
  if (!p) return 0;
  const found = legal.filter((m) => {
    const from = square(m & 127);
    return LETTER[pos.sq[m & 127] & 7] === p[1] && square((m >> 7) & 127) === p[4] && (!p[2] || from[0] === p[2]) && (!p[3] || from[1] === p[3]);
  });
  return found.length === 1 ? found[0] : 0;
}

// Đổi dãy nước UCI (ví dụ biến chính của engine) sang SAN, bắt đầu từ `fen`.
export function uciLineToSan(fen, uciMoves) {
  const pos = new Position(fen);
  const out = [];
  for (const uci of uciMoves) {
    const m = pos.parseMove(uci);
    if (!m) break;
    out.push(toSan(pos, m));
    pos.makeMove(m);
  }
  return out;
}

// Trả về { headers, startFen, moves: [{ san, uci, fen, clock }] }, `fen` là thế cờ SAU nước đó.
// Chỉ lấy biến chính; bỏ qua chú thích, biến phụ và NAG.
export function parsePgn(text) {
  const headers = {};
  const body = String(text).replace(/^\s*\[(\w+)\s+"((?:\\.|[^"\\])*)"\]\s*$/gm, (_, key, value) => {
    headers[key] = value.replace(/\\(.)/g, '$1');
    return '';
  });
  if (headers.Variant && !/^(standard|chess|from position)$/i.test(headers.Variant)) {
    throw new Error(`Chưa hỗ trợ biến thể cờ "${headers.Variant}"`);
  }

  const startFen = headers.FEN || START_FEN;
  const pos = new Position(startFen);
  const moves = [];
  let variation = 0;

  for (const [token] of body.matchAll(/\{[^}]*\}|;[^\n]*|\(|\)|[^\s(){};]+/g)) {
    if (token === '(') variation++;
    else if (token === ')') variation--;
    else if (variation > 0) continue;
    else if (token[0] === '{') {
      const clk = token.match(/\[%clk\s+([\d:.]+)\]/);
      const last = moves.at(-1);
      if (clk && last) last.clock = clk[1];
      // Lời bình bằng chữ, bỏ các lệnh dạng [%...].
      const note = token.slice(1, -1).replace(/\[%[^\]]*\]/g, '').trim();
      if (note && last) last.note = note;
    } else if (token[0] === ';' || token[0] === '$') continue;
    else if (/^(1-0|0-1|1\/2-1\/2|\*)$/.test(token)) break;
    else {
      const san = token.replace(/^\d+\.+/, '');
      if (!san) continue;
      const m = parseSan(pos, san);
      if (!m) throw new Error(`Nước đi không hợp lệ trong PGN: "${san}" (nửa nước thứ ${moves.length + 1})`);
      const entry = { san: toSan(pos, m), uci: pos.toUci(m), clock: null };
      pos.makeMove(m);
      entry.fen = pos.fen();
      moves.push(entry);
    }
  }
  if (!moves.length) throw new Error('PGN không có nước đi nào');
  return { headers, startFen, moves };
}

// Xuất ván ra PGN, kèm đồng hồ dạng %clk nếu có.
export function toPgn({ headers, startFen, moves }) {
  const tags = { ...headers };
  if (startFen !== START_FEN) Object.assign(tags, { SetUp: '1', FEN: startFen });
  const head = Object.entries(tags).map(([k, v]) => `[${k} "${String(v).replace(/["\\]/g, '\\$&')}"]`).join('\n');
  const fields = startFen.split(' ');
  const offset = fields[1] === 'b' ? 1 : 0;
  const first = Number(fields[5]) || 1;
  const body = moves.map((m, k) => {
    const slot = k + offset;
    const number = first + Math.floor(slot / 2);
    const prefix = slot % 2 === 0 ? `${number}. ` : k === 0 || moves[k - 1].clock ? `${number}... ` : '';
    return `${prefix}${m.san}${m.clock ? ` {[%clk ${m.clock}]}` : ''}`;
  });
  return `${head}\n\n${[...body, headers.Result || '*'].join(' ')}\n`;
}
