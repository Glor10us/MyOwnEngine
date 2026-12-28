#!/usr/bin/env node
// Chọn câu đố từ kho mở của Lichess (CC0) thành src/puzzles.js. Tải và giải nén kho: https://database.lichess.org/#puzzles
// Chạy: node tools/import-puzzles.js <lichess_db_puzzle.csv> [số câu]
import { createReadStream, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const [file, wanted = 8000] = process.argv.slice(2);
if (!file) throw new Error('Thiếu tệp CSV');

// Chủ đề trong src/lessons.js -> các nhãn của Lichess.
const TAGS = {
  mate1: ['mateIn1'], mate2: ['mateIn2'], mate3: ['mateIn3', 'mateIn4', 'mateIn5'], backrank: ['backRankMate'], smothered: ['smotheredMate'],
  hanging: ['hangingPiece'], fork: ['fork'], pin: ['pin'], skewer: ['skewer'], discovered: ['discoveredAttack', 'discoveredCheck', 'doubleCheck'],
  removal: ['capturingDefender'], trapped: ['trappedPiece'], sacrifice: ['sacrifice'], promotion: ['promotion', 'advancedPawn', 'underPromotion'],
  deflection: ['deflection'], attraction: ['attraction'], clearance: ['clearance'], intermezzo: ['intermezzo'], interference: ['interference'], xray: ['xRayAttack'], quiet: ['quietMove'],
  defense: ['defensiveMove'], zugzwang: ['zugzwang'], f7: ['attackingF2F7'], kingside: ['kingsideAttack', 'exposedKing'],
  pawnend: ['pawnEndgame'], rookend: ['rookEndgame'], minorend: ['bishopEndgame', 'knightEndgame'], queenend: ['queenEndgame', 'queenRookEndgame'],
};
const KEYS = Object.keys(TAGS), CODES = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BAND = 100, FROM = 400, TO = 2700;

const all = [];
for await (const line of createInterface({ input: createReadStream(file) })) {
  const [id, fen, moves, rating, deviation, popularity, plays, themes] = line.split(',');
  const r = Number(rating), length = moves?.split(' ').length;
  if (!(r >= FROM && r < TO) || deviation > 95 || popularity < 88 || plays < 300 || length > 12) continue;
  const tags = new Set(themes.split(' ')), own = KEYS.filter((k) => TAGS[k].some((t) => tags.has(t)));
  if (own.length) all.push({ id, fen, moves, rating: r, own, score: Number(popularity) + Math.log10(plays) * 3 });
}
all.sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1));

const chosen = new Set();
const fill = (list, count) => { for (const p of list) { if (count <= 0) break; if (!chosen.has(p)) { chosen.add(p); count--; } } };
const has = (test) => [...chosen].filter(test).length;
// Trước hết mỗi chủ đề có đủ câu ở mọi mức khó, chủ đề hiếm chọn trước.
const LEVELS = [[FROM, 1000], [1000, 1400], [1400, 1900], [1900, TO]];
const byTheme = KEYS.map((k) => [k, all.filter((p) => p.own.includes(k))]).sort((a, b) => a[1].length - b[1].length);
for (const [key, list] of byTheme) {
  for (const [lo, hi] of LEVELS) {
    const inside = (p) => p.own.includes(key) && p.rating >= lo && p.rating < hi;
    fill(list.filter(inside), 45 - has(inside));
  }
}
// Rồi trải đều theo điểm số.
const bands = (TO - FROM) / BAND;
for (let b = 0; b < bands; b++) {
  const inside = (p) => Math.floor((p.rating - FROM) / BAND) === b;
  fill(all.filter(inside), Math.ceil(wanted / bands) - has(inside));
}

const rows = [...chosen].sort((a, b) => a.rating - b.rating)
  .map((p) => [p.id, p.fen.split(' ').slice(0, 4).join(' '), p.moves, p.rating, p.own.map((k) => CODES[KEYS.indexOf(k)]).join('')].join('|'));
writeFileSync(fileURLToPath(new URL('../src/puzzles.js', import.meta.url)),
  `// Tạo tự động bởi tools/import-puzzles.js từ kho câu đố mở của Lichess (CC0): https://database.lichess.org/#puzzles
// Mỗi dòng: mã | thế cờ | các nước UCI, nước đầu là của đối phương | điểm | chủ đề (mỗi chữ cái là một vị trí trong KEYS).
export const KEYS = ${JSON.stringify(KEYS)};
export const CODES = '${CODES}';
export const PUZZLES = \`${rows.join('\n')}\`;
`);
console.log(`${rows.length} câu, từ ${all.length} câu đạt chất lượng`);
console.log(KEYS.map((k) => `${k}: ${has((p) => p.own.includes(k))}`).join(', '));
