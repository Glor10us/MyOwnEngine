#!/usr/bin/env node
// Tạo src/opening-names.js từ bộ tên khai cuộc của Lichess (CC0): https://github.com/lichess-org/chess-openings
// Chạy: node tools/import-openings.js <thư mục chứa a.tsv … e.tsv>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { START_FEN } from '../src/board.js';
import { positionCode } from '../src/opening-book.js';
import { parsePgn } from '../src/pgn.js';

const dir = process.argv[2];
if (!dir) throw new Error('Thiếu thư mục chứa các tệp .tsv');
const named = new Map(), along = new Set();
for (const file of readdirSync(dir).filter((f) => f.endsWith('.tsv')).sort()) {
  for (const row of readFileSync(join(dir, file), 'utf8').split('\n').slice(1)) {
    const [eco, name, pgn] = row.trim().split('\t');
    if (!pgn) continue;
    const codes = parsePgn(pgn).moves.map((m) => positionCode(m.fen));
    if (!named.has(codes.at(-1))) named.set(codes.at(-1), `${eco}|${name}`);
    codes.forEach((c) => along.add(c));
  }
}
for (const code of [...named.keys(), positionCode(START_FEN)]) along.delete(code);
writeFileSync(fileURLToPath(new URL('../src/opening-names.js', import.meta.url)),
  `// Tạo tự động bởi tools/import-openings.js từ github.com/lichess-org/chess-openings (CC0).
// NAMED: mỗi dòng là mã thế cờ (7 ký tự), mã ECO, tên. ALONG: mã các thế không có tên riêng nằm trên đường tới đó.
export const NAMED = \`${[...named].map(([code, text]) => code + text).join('\n')}\`;
export const ALONG = '${[...along].join('')}';
`);
console.log(`${named.size} thế có tên, ${along.size} thế trên đường đi`);
