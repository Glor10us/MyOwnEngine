#!/usr/bin/env node
// Gom các tệp tĩnh vào dist/ để đăng web (Vercel). Chạy: npm run build
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STATIC } from '../src/server.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
rmSync(DIST, { recursive: true, force: true });

const files = [...new Set(STATIC.values()), 'src/uci-pool.js', 'web/stockfish-wasm.js', 'web/vendor/stockfish'];
for (const file of files.filter((f) => f !== 'web/index.html')) {
  mkdirSync(dirname(join(DIST, file)), { recursive: true });
  cpSync(join(ROOT, file), join(DIST, file), { recursive: true });
}
// Đánh dấu để giao diện biết không có máy chủ cục bộ.
const html = readFileSync(join(ROOT, 'web/index.html'), 'utf8').replace('<html lang="vi">', '<html lang="vi" data-hosted>');
if (!html.includes('data-hosted')) throw new Error('Không gắn được data-hosted vào index.html');
writeFileSync(join(DIST, 'index.html'), html);
console.log(`Đã gom ${files.length} mục vào dist/`);
