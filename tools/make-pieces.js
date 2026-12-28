#!/usr/bin/env node
// Vẽ bộ quân "TCNS" (hình tự thiết kế) ra web/pieces/tcns/*.svg. Chạy: node tools/make-pieces.js
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../web/pieces/tcns/', import.meta.url));

const COLORS = {
  w: { top: '#ffffff', bottom: '#e9e7e2', line: '#4b4845', shade: '#8d8880', shadeOpacity: .38, shine: '#ffffff', shineOpacity: 0, detail: '#4b4845' },
  b: { top: '#6b6764', bottom: '#4a4744', line: '#242220', shade: '#1b1a18', shadeOpacity: .42, shine: '#ffffff', shineOpacity: .2, detail: '#d8d4ce' },
};

const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const bar = (x1, x2, y1, y2) => {
  const r = (y2 - y1) / 2;
  return `M${x1 + r} ${y1}H${x2 - r}a${r} ${r} 0 0 1 0 ${2 * r}H${x1 + r}a${r} ${r} 0 0 1 0 ${-2 * r}Z`;
};
// Đế loe dùng chung: `half` là nửa bề rộng, `neck` là nửa bề rộng phần thân nối vào.
const base = (half, neck, top) =>
  `M${50 - neck} ${top}C${50 - neck} ${top + 12} ${50 - half + 4} 73 ${50 - half + 1} 82`
  + `Q${50 - half} 91 ${50 - half + 6} 91H${50 + half - 6}Q${50 + half} 91 ${50 + half - 1} 82`
  + `C${50 + half - 4} 73 ${50 + neck} ${top + 12} ${50 + neck} ${top}Z`;

// Mỗi quân: các mảng xếp chồng từ dưới lên, và nét chi tiết vẽ sau cùng.
const PIECES = {
  P: { parts: [base(25, 9, 48), circle(50, 33, 16), bar(34, 66, 46, 55)] },
  R: {
    parts: [
      base(30, 17, 40),
      'M24 16Q24 13 27 13H35Q38 13 38 16V21H44V16Q44 13 47 13H53Q56 13 56 16V21H62V16Q62 13 65 13H73Q76 13 76 16V33Q76 36 73 38L66 43H34L27 38Q24 36 24 33Z',
      bar(23, 77, 71, 80),
    ],
  },
  N: {
    parts: [
      'M27 91Q22 91 23 83C25 70 40 64 45 51C40 54 34 54 31 58Q27 63 21 59Q14 55 17 47C21 38 25 34 28 26C30 20 34 17 38 15L38 8Q39 5 42 8L49 14C69 16 80 34 79 58C79 68 77 74 78 83Q79 91 73 91Z',
    ],
    details: [['fill', circle(38, 31, 3.4)], ['line', 'M22 51.500L25 49.500'], ['line', 'M56 24C67 32 71 46 69 66']],
  },
  B: {
    parts: [
      base(28, 10, 56),
      circle(50, 13, 6),
      'M50 18C62 25 69 35 68 45Q67 55 58 59H42Q33 55 32 45C31 35 38 25 50 18Z',
      bar(32, 68, 56, 64.500),
    ],
    details: [['line', 'M59 29L50 41']],
  },
  Q: {
    parts: [
      circle(13, 29, 6), circle(31, 18, 6), circle(50, 13, 6.500), circle(69, 18, 6), circle(87, 29, 6),
      'M14 33L27 72H73L86 33L68 53L68 23L55 49L50 18L45 49L32 23L32 53Z',
      'M27 69H73L77 82Q79 91 73 91H27Q21 91 23 82Z',
    ],
    details: [['line', 'M29 79.500H71']],
  },
  K: {
    parts: [
      'M46 5H54Q55 5 55 6V11H60Q61 11 61 12V18Q61 19 60 19H55V32H45V19H40Q39 19 39 18V12Q39 11 40 11H45V6Q45 5 46 5Z',
      'M50 30C58 24 73 24 81 33C90 44 83 59 74 72H26C17 59 10 44 19 33C27 24 42 24 50 30Z',
      'M27 69H73L77 82Q79 91 73 91H27Q21 91 23 82Z',
    ],
    details: [['line', 'M50 33V60'], ['line', 'M29 79.500H71']],
  },
};

function draw(color, { parts, details = [] }) {
  const c = COLORS[color];
  const all = parts.join('');
  const line = `stroke="${c.line}" stroke-width="4" stroke-linejoin="round"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">`
    + `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse"><stop offset=".1" stop-color="${c.top}"/><stop offset=".9" stop-color="${c.bottom}"/></linearGradient>`
    // Bóng: phần thân nằm ngoài bản sao bị đẩy sang trái, nên chỉ còn viền tối bên phải.
    + `<mask id="m"><rect width="100" height="100" fill="#fff"/><path d="${all}" fill="#000" transform="translate(-6 -2)"/></mask>`
    + `<mask id="h"><rect width="100" height="100" fill="#fff"/><path d="${all}" fill="#000" transform="translate(3.500 2.500)"/></mask></defs>`
    // Viền ngoài trước, rồi từng mảng, để đường viền giữa các mảng mảnh hơn đường bao.
    + `<path d="${all}" fill="${c.line}" stroke="${c.line}" stroke-width="5.500" stroke-linejoin="round"/>`
    + parts.map((d) => `<path d="${d}" fill="url(#g)" ${line.replace('"4"', '"2"')}/>`).join('')
    + `<path d="${all}" fill="${c.shade}" opacity="${c.shadeOpacity}" mask="url(#m)"/>`
    + (c.shineOpacity ? `<path d="${all}" fill="${c.shine}" opacity="${c.shineOpacity}" mask="url(#h)"/>` : '')
    + details.map(([kind, d]) => (kind === 'fill'
      ? `<path d="${d}" fill="${c.detail}"/>`
      : `<path d="${d}" fill="none" stroke="${c.detail}" stroke-width="3.500" stroke-linecap="round"/>`)).join('')
    + '</svg>\n';
}

mkdirSync(OUT, { recursive: true });
for (const color of ['w', 'b']) {
  for (const [name, piece] of Object.entries(PIECES)) writeFileSync(`${OUT}${color}${name}.svg`, draw(color, piece));
}
console.log(`Đã ghi 12 quân vào ${OUT}`);
