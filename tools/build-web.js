#!/usr/bin/env node
// Gom các tệp tĩnh vào dist/ để đăng web (Vercel). Chạy: npm run build
import { createHash } from 'node:crypto';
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
// Tải trước mọi mô-đun cùng lúc, thay vì để trình duyệt lần theo từng lệnh import. Tệp nặng chỉ nạp khi cần thì bỏ qua.
const preload = files.filter((f) => f.endsWith('.js') && !/puzzles\.js$|opening-names|analysis-worker|src\/engine|src\/eval/.test(f) || f === 'web/puzzles.js')
  .map((f) => `  <link rel="modulepreload" href="${f}">\n`).join('');
const page = readFileSync(join(ROOT, 'web/index.html'), 'utf8').replace('</head>', () => `${preload}</head>`);

// Tệp chạy nền để mở được khi mất mạng. Stockfish nặng và bộ quân gỗ ít người chọn nên chỉ lưu khi đã dùng tới.
const offline = ['/', ...files.filter((f) => !/index\.html|vendor|share\.jpg|pieces\/go|\.txt$/.test(f)).map((f) => `/${f}`)];
const template = readFileSync(join(ROOT, 'web/sw.js'), 'utf8');
// Mã bản: đổi khi có bất kỳ tệp nào đổi. Tệp chạy nền so mã này để biết bản đang giữ còn đúng không.
const hash = createHash('sha1').update(page).update(template);
for (const file of offline.slice(1)) hash.update(readFileSync(join(ROOT, file)));
const build = hash.digest('hex').slice(0, 10);

// data-hosted còn cho giao diện biết là không có máy chủ cục bộ.
const html = page.replace('<html lang="vi">', `<html lang="vi" data-hosted="${build}">`);
const worker = template.replace('/* BUILD */', build).replace('[/* FILES */]', JSON.stringify(offline));
if (!html.includes(`data-hosted="${build}"`) || !html.includes('modulepreload')) throw new Error('Không gắn được mã bản vào index.html');
if (!worker.includes(`'${build}'`) || !worker.includes('/web/app.js')) throw new Error('Không điền được mã bản và danh sách tệp vào sw.js');
writeFileSync(join(DIST, 'index.html'), html);
writeFileSync(join(DIST, 'sw.js'), worker);
console.log(`Đã gom ${files.length} mục vào dist/, bản ${build}`);
