#!/usr/bin/env node
// Máy chủ web cục bộ: phục vụ giao diện phân tích và làm trung gian gọi Chess.com.
import { createServer } from 'node:http';
import { readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { extname } from 'node:path';
import { listMonths, listGames, findGameByUrl, ChessComError } from './chesscom.js';
import { findStockfish, StockfishPool, POOL_SIZE } from './stockfish.js';
import { availableParallelism } from 'node:os';

const ROOT = new URL('..', import.meta.url);
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const LASTING = /^(image|font)\//; // hình và phông chữ ít đổi, cho trình duyệt giữ lại một ngày
// Chỉ những tệp này được gửi cho trình duyệt.
const inside = (dir, type) => readdirSync(new URL(dir, ROOT)).filter((f) => type.test(f)).map((f) => dir + f);
export const STATIC = new Map([
  ['/', 'web/index.html'],
  ...[...inside('web/', /\.(js|css|webmanifest)$/), ...inside('web/icons/', /\.(png|jpg)$/), ...inside('web/art/', /\.webp$/), ...inside('web/fonts/', /\.(woff2|txt)$/),
    ...inside('web/pieces/', /\.svg$/), ...inside('web/pieces/nga/', /\.webp$/), ...inside('web/pieces/go/', /\.webp$/),
    ...['board', 'eval', 'engine', 'pgn', 'fen', 'analysis', 'game', 'tactics', 'coach', 'review', 'openings', 'opening-book', 'opening-names', 'lessons', 'puzzles'].map((f) => `src/${f}.js`)].map((f) => [`/${f}`, f]),
]);

const API = {
  '/api/months': async (q) => ({ months: await listMonths(q.get('user')) }),
  '/api/games': async (q) => ({ games: await listGames(q.get('user'), q.get('month') || '') }),
  '/api/game': async (q) => ({ game: await findGameByUrl(q.get('url')) }),
};

async function readJson(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 100_000) throw new TypeError('Yêu cầu quá lớn');
  }
  return JSON.parse(body);
}

export function createApp({ stockfishPath = findStockfish() } = {}) {
  const pool = stockfishPath ? new StockfishPool(stockfishPath) : null;

  // POST /api/analyze: trình duyệt hủy yêu cầu thì Stockfish cũng dừng.
  async function analyze(req, res) {
    // Bắt buộc JSON để trang web khác không gửi lén được (trình duyệt sẽ chặn ở bước preflight).
    if (req.method !== 'POST' || !req.headers['content-type']?.startsWith('application/json')) return [405, { error: 'Cần POST JSON' }];
    if (!pool) return [503, { error: 'Chưa cài Stockfish' }];
    const abort = new AbortController();
    res.on('close', () => abort.abort());
    try {
      const body = await readJson(req);
      // Phân tích cả ván chạy nhiều tiến trình cùng lúc nên mỗi tiến trình được ít luồng hơn.
      const cpus = availableParallelism();
      const threads = body.live ? Math.max(1, Math.min(4, cpus - 1)) : Math.max(1, Math.min(2, Math.floor(cpus / POOL_SIZE)));
      return [200, { result: await pool.analyze(body, { signal: abort.signal, threads }) }];
    } catch (e) {
      console.error(e);
      return [e instanceof TypeError || e instanceof SyntaxError ? 400 : 500, { error: e.message }];
    }
  }

  const server = createServer(async (req, res) => {
    const send = (status, type, body) => {
      res.writeHead(status, { 'Content-Type': LASTING.test(type) && type !== TYPES['.svg'] ? type : `${type}; charset=utf-8`, 'Cache-Control': LASTING.test(type) ? 'max-age=86400' : 'no-store' });
      res.end(body);
    };
    const json = (status, data) => send(status, 'application/json', JSON.stringify(data));
    try {
      // Chặn trang web lạ trỏ tên miền về 127.0.0.1 để mượn máy chủ này.
      if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) return json(403, { error: 'Host không hợp lệ' });
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/api/engine') return json(200, { stockfish: !!pool, workers: POOL_SIZE });
      if (url.pathname === '/api/analyze') return json(...await analyze(req, res));
      if (API[url.pathname]) return json(200, await API[url.pathname](url.searchParams));
      const path = STATIC.get(url.pathname);
      if (!path) return json(404, { error: 'Không tìm thấy' });
      send(200, TYPES[extname(path)], await readFile(fileURLToPath(new URL(path, ROOT))));
    } catch (e) {
      if (!(e instanceof ChessComError)) console.error(e);
      json(e.status || 500, { error: e instanceof ChessComError ? e.message : 'Lỗi máy chủ' });
    }
  });
  server.on('close', () => pool?.close());
  return server;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const port = Number(process.env.PORT) || 3000;
  createApp()
    .on('error', (e) => {
      console.error(e.code === 'EADDRINUSE' ? `Cổng ${port} đang bận, đặt biến môi trường PORT khác.` : e.message);
      process.exit(1);
    })
    .listen(port, '127.0.0.1', () => {
      console.log(`Mở http://localhost:${port} để phân tích ván đấu`);
      console.log(findStockfish() ? 'Đã tìm thấy Stockfish.' : 'Không thấy Stockfish, dùng engine có sẵn.');
    });
}
