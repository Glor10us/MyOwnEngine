import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { request } from 'node:http';
import { Position } from '../src/board.js';
import { parsePgn, parseSan, toSan, uciLineToSan, toPgn } from '../src/pgn.js';
import { judgeMove } from '../src/analysis.js';
import { parseGameUrl } from '../src/chesscom.js';
import { createApp, STATIC } from '../src/server.js';
import { findStockfish, StockfishPool } from '../src/stockfish.js';

const PGN = `[Event "Live Chess"]
[White "a"]
[Black "b"]
[Result "1-0"]

1. e4 {[%clk 0:02:59.9]} 1... e5 {[%clk 0:02:58]} 2. Bc4 (2. Nf3 Nc6 (2... d6)) Nc6 $1 3. Qh5?! Nf6?? 4. Qxf7# 1-0`;

test('đọc PGN kiểu Chess.com: đồng hồ, biến phụ, NAG, chiếu hết', () => {
  const game = parsePgn(PGN);
  assert.equal(game.headers.White, 'a');
  assert.deepEqual(game.moves.map((m) => m.san), ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#']);
  assert.equal(game.moves[0].clock, '0:02:59.9');
  assert.equal(game.moves.at(-1).uci, 'h5f7');
});

test('SAN: phân biệt quân, phong cấp, nhập thành, ăn tốt qua đường', () => {
  const san = (fen, uci) => {
    const pos = new Position(fen);
    return toSan(pos, pos.parseMove(uci));
  };
  assert.equal(san('4k3/8/8/8/8/8/4K3/R6R w - - 0 1', 'a1d1'), 'Rad1');
  assert.equal(san('R7/4k3/8/8/8/8/4K3/R7 w - - 0 1', 'a1a4'), 'R1a4');
  assert.equal(san('8/P7/8/8/8/8/k6K/8 w - - 0 1', 'a7a8q'), 'a8=Q+');
  assert.equal(san('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1c1'), 'O-O-O');
  assert.equal(san('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'e5d6'), 'exd6');
  const pos = new Position('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  assert.equal(pos.toUci(parseSan(pos, '0-0')), 'e1g1');
  assert.deepEqual(uciLineToSan(pos.fen(), ['e1g1', 'e8c8']), ['O-O', 'O-O-O']);
});

test('PGN sai thì báo lỗi', () => {
  assert.throws(() => parsePgn('1. e4 e5 2. Ke3'), /không hợp lệ/);
  assert.throws(() => parsePgn(''), /không có nước/);
  assert.throws(() => parsePgn('[Variant "Chess960"]\n\n1. e4'), /biến thể/);
});

test('phân loại nước đi theo góc nhìn bên đi', () => {
  assert.equal(judgeMove({ cp: 0 }, { cp: -600 }, 'w', false).kind, 'blunder');
  assert.equal(judgeMove({ cp: 0 }, { cp: -600 }, 'b', false).kind, 'excellent');
  assert.equal(judgeMove({ cp: 20 }, { mate: 0, winner: 'w' }, 'w', true).accuracy > 99, true);
});

test('nhận các dạng link ván Chess.com', () => {
  assert.deepEqual(parseGameUrl('https://www.chess.com/game/live/123456'), { type: 'live', id: '123456' });
  assert.deepEqual(parseGameUrl('chess.com/analysis/game/daily/99?tab=review'), { type: 'daily', id: '99' });
  assert.deepEqual(parseGameUrl('https://www.chess.com/live/game/5'), { type: 'live', id: '5' });
  assert.deepEqual(parseGameUrl('https://www.chess.com/game/777'), { type: null, id: '777' });
  assert.equal(parseGameUrl('https://evil.example/game/live/1'), null);
});

test('máy chủ chỉ phục vụ tệp được phép', async () => {
  const server = createApp();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const get = (path, host) => new Promise((resolve, reject) => {
    request({ host: '127.0.0.1', port, path, headers: host ? { host } : {} }, (res) => {
      res.resume();
      resolve(res.statusCode);
    }).on('error', reject).end();
  });
  try {
    for (const path of ['/', '/web/app.js', '/web/style.css', '/web/analysis-worker.js', '/src/engine.js', '/web/pieces/wN.svg', '/web/pieces/nga/bQ.webp', '/web/pieces/go/wK.webp', '/web/art/hero.webp', '/web/fonts/nunito-latin.woff2', '/web/fonts/LICENSES.txt', '/web/play.js', '/web/sound.js', '/src/game.js', '/src/opening-names.js', '/web/icons/icon-192.png', '/web/manifest.webmanifest']) {
      assert.equal(await get(path), 200, path);
    }
    // Mọi mô-đun mà giao diện nạp đều phải có trong danh sách.
    for (const [path, file] of STATIC) {
      if (!file.endsWith('.js')) continue;
      for (const [, target] of readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').matchAll(/(?:from |import\()'(\.[^']+)'/g)) {
        const wanted = new URL(target, `http://x${path}`).pathname;
        if (wanted !== '/src/uci-pool.js') assert.ok(STATIC.has(wanted), `${file} cần ${wanted}`);
      }
    }
    assert.equal(await get('/package.json'), 404);
    assert.equal(await get('/web/../package.json'), 404);
    assert.equal(await get('/api/months?user=..%2F'), 400);
    assert.equal(await get('/', 'evil.example'), 403);
  } finally {
    server.close();
  }
});

const skip = !findStockfish() && 'chưa cài Stockfish';

test('Stockfish: điểm theo phía Trắng, chiếu hết, chặn nước lạ, hủy được', { skip }, async () => {
  const pool = new StockfishPool(findStockfish(), 1);
  try {
    const mate = await pool.analyze({ fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', movetime: 200 });
    assert.equal(mate.best, 'a1a8');
    assert.deepEqual(mate.score, { mate: 1, winner: 'w' });
    const black = await pool.analyze({ fen: '4k3/8/8/8/8/8/8/QQ2K3 b - - 0 1', movetime: 200 });
    assert.equal(black.score.winner ?? (black.score.cp > 0 ? 'w' : 'b'), 'w');
    const over = await pool.analyze({ fen: 'R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1' });
    assert.deepEqual(over.score, { mate: 0, winner: 'w' });
    await assert.rejects(pool.analyze({ fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', moves: ['e1e2\nquit'] }), TypeError);

    const abort = new AbortController();
    const started = Date.now();
    setTimeout(() => abort.abort(), 200);
    await pool.analyze({ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', movetime: 20000 }, { signal: abort.signal });
    assert.ok(Date.now() - started < 5000);
  } finally {
    pool.close();
  }
});
