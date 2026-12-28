// Nhận tên khai cuộc của một ván: bộ tên đầy đủ (opening-names.js) và các bài trong kho học (openings.js).
import { Position } from './board.js';
import { parseSan } from './pgn.js';
import { OPENINGS } from './openings.js';

const LAST_PLY = 40; // xa hơn thì không còn là khai cuộc
const keyOf = (fen) => fen.split(' ').slice(0, 3).join(' ');
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

// Mã 7 ký tự (42 bit) của một thế cờ: quân, lượt đi, quyền nhập thành.
export function positionCode(fen) {
  const key = keyOf(fen);
  let a = 0x9e3779b9, b = 0x41c6ce57;
  for (let i = 0; i < key.length; i++) {
    const c = key.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  let n = (a >>> 11) * 2 ** 21 + (b >>> 11), out = '';
  for (let i = 0; i < 7; i++) { out += DIGITS[n % 64]; n = Math.floor(n / 64); }
  return out;
}

// ---------- Bộ tên đầy đủ, nạp khi cần vì khá nặng ----------
let named = null, along = null, loading = null;

export function loadOpeningNames() {
  return loading ??= import('./opening-names.js').then(({ NAMED, ALONG }) => {
    named = new Map(NAMED.split('\n').map((row) => [row.slice(0, 7), row.slice(7).split('|')]));
    along = new Set(ALONG.match(/.{7}/g));
  }).catch((e) => { loading = null; throw e; });
}

// ---------- Tên tiếng Việt ----------
const NOUNS = {
  French: 'Pháp', Italian: 'Ý', English: 'Anh', Dutch: 'Hà Lan', Scotch: 'Scotland', Polish: 'Ba Lan', Hungarian: 'Hungary', Danish: 'Đan Mạch',
  Latvian: 'Latvia', Scandinavian: 'Scandinavia', Portuguese: 'Bồ Đào Nha', Spanish: 'Tây Ban Nha', Russian: 'Nga', Czech: 'Séc', Swedish: 'Thụy Điển', Norwegian: 'Na Uy',
  Indian: 'Ấn Độ', "King's Indian": 'Ấn Độ cánh vua', "Queen's Indian": 'Ấn Độ cánh hậu', 'Old Indian': 'Ấn Độ cổ', 'East Indian': 'Đông Ấn', 'Nimzo-Indian': 'Nimzo-Ấn Độ', 'Bogo-Indian': 'Bogo-Ấn Độ',
  "King's Pawn": 'tốt vua', "Queen's Pawn": 'tốt hậu', "King's Knight": 'mã vua', "King's Knight's": 'mã vua', "Queen's Knight": 'mã hậu', 'Four Knights': 'bốn mã', 'Three Knights': 'ba mã', 'Two Knights': 'hai mã', "Bishop's": 'tượng', Center: 'trung tâm',
  "King's": 'Vua', "Queen's": 'Hậu', "Petrov's": 'Petrov', Modern: 'Hiện đại', Classical: 'Cổ điển', Exchange: 'Đổi quân', Advance: 'Tiến tốt', Closed: 'Đóng', Open: 'Mở', Normal: 'Thường', Quiet: 'Yên tĩnh',
  Symmetrical: 'Đối xứng', Orthodox: 'Chính thống', Traditional: 'Truyền thống', Dragon: 'Rồng', 'Accelerated Dragon': 'Rồng tăng tốc', 'Hyperaccelerated Dragon': 'Rồng siêu tốc', 'Poisoned Pawn': 'Tốt độc',
  'Fried Liver': 'Gan rán', 'Old': 'Cổ', 'Main': 'chính', Elephant: 'Voi', 'Modern Exchange': 'Đổi quân hiện đại', 'Closed Sicilian': 'Sicilian đóng',
};
const DIRECT = { 'Ruy Lopez': 'Tây Ban Nha (Ruy Lopez)', 'Main Line': 'nhánh chính', Closed: 'đóng', Open: 'mở', Classical: 'cổ điển', Exchange: 'đổi quân', 'Giuoco Piano': 'Giuoco Piano', "Queen's Gambit": 'Gambit Hậu', "King's Gambit": 'Gambit Vua' };
const SUFFIX = [['Defense', 'Phòng thủ'], ['Opening', 'Khai cuộc'], ['Game', 'Khai cuộc'], ['Countergambit', 'Gambit phản công'], ['Gambit', 'Gambit'], ['Counterattack', 'Phản công'],
  ['Attack', 'Tấn công'], ['System', 'Hệ thống'], ['Variation', 'biến'], ['Line', 'nhánh'], ['Trap', 'Bẫy'], ['Formation', 'Đội hình'], ['Sacrifice', 'Thí quân']];
const STATE = { Accepted: 'nhận', Declined: 'từ chối', Deferred: 'hoãn', Reversed: 'đảo màu' };

function phrase(text) {
  if (DIRECT[text]) return DIRECT[text];
  if (text.startsWith('with ')) return `với ${phrase(text.slice(5))}`;
  const last = text.slice(text.lastIndexOf(' ') + 1), rest = text.slice(0, -last.length - 1);
  if (rest && STATE[last]) return `${phrase(rest)} ${STATE[last]}`;
  const hit = rest && SUFFIX.find(([word]) => word === last);
  return hit ? `${hit[1]} ${NOUNS[rest] ?? rest}` : NOUNS[text] ?? text;
}
// "Sicilian Defense: Najdorf Variation, English Attack" -> "Phòng thủ Sicilian: biến Najdorf, Tấn công Anh"
export const vietnameseName = (name) => name.split(': ').map((part) => part.split(', ').map(phrase).join(', ')).join(': ');

// ---------- Kho học ----------
let lessons = null;

function buildLessons() {
  lessons = new Map();
  for (const o of OPENINGS.filter((x) => x.cat !== 'trap')) {
    for (const [line, text] of o.lines) {
      const pos = new Position();
      const sans = text.replace(/\{[^}]*\}/g, ' ').split(/\s+/).map((t) => t.replace(/^\d+\.+/, '')).filter(Boolean);
      sans.forEach((san, i) => {
        pos.makeMove(parseSan(pos, san));
        if (i < 1) return;
        const key = keyOf(pos.fen()), full = `${o.name}: ${line}`, seen = lessons.get(key);
        // Thế mà nhiều biến cùng khai cuộc đi qua thì chỉ lấy tên khai cuộc.
        if (!seen) lessons.set(key, { name: full, id: o.id });
        else if (seen.id === o.id && seen.name !== full) seen.name = o.name;
      });
    }
  }
}

// Khai cuộc của ván, theo thế khớp muộn nhất: { name, eco, en, id, ply }, hoặc null.
// id: bài học tương ứng (nếu có). eco, en chỉ có khi bộ tên đầy đủ đã nạp.
export function openingOf(fens) {
  if (!lessons) buildLessons();
  const latest = (find) => {
    for (let ply = Math.min(fens.length - 1, LAST_PLY); ply > 0; ply--) {
      const hit = find(fens[ply]);
      if (hit) return { hit, ply };
    }
    return null;
  };
  const lesson = latest((fen) => lessons.get(keyOf(fen)));
  const full = named && latest((fen) => named.get(positionCode(fen)));
  if (!full) return lesson && { name: lesson.hit.name, id: lesson.hit.id, ply: lesson.ply };
  const [eco, en] = full.hit;
  return { name: vietnameseName(en), eco, en, id: lesson?.hit.id ?? null, ply: full.ply };
}

export function inBook(fen) {
  if (!lessons) buildLessons();
  if (lessons.has(keyOf(fen))) return true;
  if (!named) return false;
  const code = positionCode(fen);
  return named.has(code) || along.has(code);
}
