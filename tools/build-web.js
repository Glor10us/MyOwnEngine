#!/usr/bin/env node
// Gom các tệp tĩnh vào dist/ để đăng web (Vercel). Chạy: npm run build
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STATIC } from '../src/server.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
rmSync(DIST, { recursive: true, force: true });

const files = [...new Set(STATIC.values()), 'src/uci-pool.js', 'web/vendor/stockfish'].filter((f) => f !== 'web/sw.js');
for (const file of files.filter((f) => f !== 'web/index.html')) {
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  cpSync(join(ROOT, file), join(DIST, file), { recursive: true });
}
// Đánh dấu để giao diện biết không có máy chủ cục bộ.
// Tải trước mọi mô-đun cùng lúc, thay vì để trình duyệt lần theo từng lệnh import. Tệp nặng chỉ nạp khi cần thì bỏ qua.
const preload = files.filter((f) => f.endsWith('.js') && !/puzzles\.js$|opening-names|analysis-worker|src\/engine|src\/eval/.test(f) || f === 'web/puzzles.js')
  .map((f) => `  <link rel="modulepreload" href="${f}">\n`).join('');
const html = readFileSync(join(ROOT, 'web/index.html'), 'utf8').replace('<html lang="vi">', '<html lang="vi" data-hosted>').replace('</head>', () => `${preload}</head>`);
if (!html.includes('data-hosted') || !html.includes('modulepreload')) throw new Error('Không gắn được data-hosted vào index.html');
writeFileSync(join(DIST, 'index.html'), html);

// Tệp chạy nền để mở được khi mất mạng. Stockfish nặng và bộ quân gỗ ít người chọn nên chỉ lưu khi đã dùng tới.
const offline = ['/', ...files.filter((f) => !/index\.html|vendor|share\.jpg|pieces\/go|\.txt$/.test(f)).map((f) => `/${f}`)];
const worker = readFileSync(join(ROOT, 'web/sw.js'), 'utf8').replace('[/* FILES */]', JSON.stringify(offline));
if (!worker.includes('/web/app.js')) throw new Error('Không điền được danh sách tệp vào sw.js');
writeFileSync(join(DIST, 'sw.js'), worker);
console.log(`Đã gom ${files.length} mục vào dist/`);
