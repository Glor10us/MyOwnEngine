import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Position, START_FEN } from '../src/board.js';
import { Engine } from '../src/engine.js';
import { evaluate } from '../src/eval.js';
import { gameResult, timeoutResult } from '../src/game.js';
import { parsePgn, toPgn } from '../src/pgn.js';
import { findStockfish, StockfishPool } from '../src/stockfish.js';

function fensAfter(moves, start = START_FEN) {
  const pos = new Position(start);
  return [start, ...moves.split(' ').map((uci) => {
    assert.ok(pos.makeMove(pos.parseMove(uci)), uci);
    return pos.fen();
  })];
}

test('kết thúc ván: chiếu hết, hết nước, thiếu quân, 50 nước', () => {
  assert.deepEqual(gameResult(fensAfter('f2f3 e7e5 g2g4 d8h4')), { score: '0-1', reason: 'chiếu hết' });
  assert.equal(gameResult(['7k/5Q2/6K1/8/8/8/8/8 b - - 0 1']).reason, 'hết nước đi');
  assert.equal(gameResult(['4k3/8/8/8/8/8/8/2B1K3 w - - 0 1']).reason, 'không đủ quân chiếu hết');
  assert.equal(gameResult(['4k3/8/8/8/8/8/8/1NB1K3 w - - 0 1']), null);
  assert.equal(gameResult(['4k3/8/8/8/8/8/8/R3K3 w - - 100 90']).reason, 'luật 50 nước');
  assert.equal(gameResult([START_FEN]), null);
});

test('lặp ba lần: ô bắt tốt qua đường ảo không làm thế cờ khác đi', () => {
  const shuffle = 'g8f6 g1f3 f6g8 f3g1';
  assert.equal(gameResult(fensAfter(`e2e4 ${shuffle}`)), null);
  assert.equal(gameResult(fensAfter(`e2e4 ${shuffle} ${shuffle}`)).reason, 'lặp lại ba lần');
});

test('hết giờ: hòa nếu đối phương chỉ còn vua', () => {
  assert.equal(timeoutResult(START_FEN, 'w').score, '0-1');
  assert.equal(timeoutResult('4k3/8/8/8/8/8/8/R3K3 w - - 0 1', 'w').score, '1/2-1/2');
});

test('xuất PGN rồi đọc lại được đúng ván', () => {
  const headers = { White: 'Bạn "A"', Black: 'Máy', Result: '1-0' };
  const game = parsePgn('1. e4 {[%clk 0:05:00]} e5 {[%clk 0:04:58.1]} 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7#');
  const again = parsePgn(toPgn({ ...game, headers }));
  assert.deepEqual(again.moves, game.moves);
  assert.deepEqual(again.headers, headers);
  const black = parsePgn('[FEN "4k3/8/8/8/8/8/4P3/4K3 b - - 0 7"]\n\n7... Kd7 8. e4');
  assert.deepEqual(parsePgn(toPgn(black)).moves, black.moves);
});

// Đổi màu và lật bàn thì điểm của bên đang đi phải giữ nguyên.
test('hàm đánh giá đối xứng giữa hai bên', () => {
  const mirror = (fen) => {
    const [board, side, castling] = fen.split(' ');
    const swap = (s) => s.replace(/[a-z]/gi, (c) => (c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()));
    return `${swap(board.split('/').reverse().join('/'))} ${side === 'w' ? 'b' : 'w'} ${swap(castling)} - 0 1`;
  };
  for (const fen of [
    'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',
    '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
    'r1bq1rk1/pp3ppp/2n1pn2/2pp4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 b - - 0 1',
  ]) assert.equal(evaluate(new Position(fen)), evaluate(new Position(mirror(fen))), fen);
});

test('SEE: tính đúng chuỗi ăn quân và trả bàn cờ về như cũ', () => {
  const engine = new Engine({ hashMB: 1 });
  const see = (fen, uci) => {
    engine.setPosition(fen);
    const value = engine.see(engine.pos.parseMove(uci));
    assert.equal(engine.pos.fen(), fen);
    return value;
  };
  assert.equal(see('1k1r4/1pp4p/p7/4p3/8/P5P1/1PP4P/2K1R3 w - - 0 1', 'e1e5'), 100);
  assert.equal(see('1k1r3q/1ppn3p/p4b2/4p3/8/P2N2P1/1PP1R1BP/2K1Q3 w - - 0 1', 'd3e5'), 100 - 320);
  assert.equal(see('4k3/8/3p4/4p3/8/8/4R3/4K3 w - - 0 1', 'e2e5'), 100 - 500);
});

test('cấp yếu vẫn đi đúng luật và thấy chiếu hết ngay trước mắt', () => {
  const engine = new Engine({ hashMB: 1 });
  engine.setPosition('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1');
  assert.equal(engine.pickWeak({ depth: 1, noise: 260 }), 'a1a8');
  engine.setPosition();
  for (let i = 0; i < 20; i++) assert.ok(engine.pos.parseMove(engine.pickWeak({ depth: 1, noise: 260 })));
});

test('Stockfish giới hạn Elo rồi trở lại hết sức', { skip: !findStockfish() && 'chưa cài Stockfish' }, async () => {
  const pool = new StockfishPool(findStockfish(), 1);
  try {
    const fen = START_FEN;
    assert.ok(new Position().parseMove((await pool.analyze({ fen, movetime: 100, elo: 1500 })).best));
    assert.equal([...pool.all][0].elo, 1500);
    await pool.analyze({ fen, movetime: 100 });
    assert.equal([...pool.all][0].elo, 0);
  } finally {
    pool.close();
  }
});
