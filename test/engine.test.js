import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { Position } from '../src/board.js';
import { Engine } from '../src/engine.js';

// Số nút perft chuẩn (chessprogramming.org/Perft_Results).
const PERFT = [
  ['startpos', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', [20, 400, 8902, 197281]],
  ['kiwipete', 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', [48, 2039, 97862]],
  ['vị trí 3', '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', [14, 191, 2812, 43238]],
  ['vị trí 4', 'r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', [6, 264, 9467]],
  ['vị trí 5', 'rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', [44, 1486, 62379]],
];

for (const [name, fen, counts] of PERFT) {
  test(`perft ${name}`, () => {
    const pos = new Position(fen);
    counts.forEach((expected, i) => assert.equal(pos.perft(i + 1), expected, `độ sâu ${i + 1}`));
    assert.equal(pos.fen(), fen.replace(/ \d+ \d+$/, (s) => s), 'thế cờ phải về nguyên trạng sau perft');
  });
}

test('hash tăng dần khớp hash tính lại từ đầu', () => {
  const pos = new Position('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1');
  const walk = (d) => {
    if (d === 0) return;
    for (const m of pos.generate()) {
      if (!pos.makeMove(m)) continue;
      const { hi, lo } = pos;
      pos.computeHash();
      assert.equal(hi, pos.hi);
      assert.equal(lo, pos.lo);
      walk(d - 1);
      pos.unmakeMove();
    }
  };
  walk(3);
});

test('tìm chiếu hết trong 1 nước', () => {
  const e = new Engine({ hashMB: 4 });
  e.setPosition('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1');
  assert.equal(e.search({ depth: 4 }), 'a1a8');
});

test('chiếu hết bằng xe khi vua đen bị dồn góc', () => {
  const e = new Engine({ hashMB: 4 });
  e.setPosition('k7/8/1K6/8/8/8/8/7R w - - 0 1');
  assert.equal(e.search({ depth: 4 }), 'h1h8');
});

test('ăn quân hậu bị bỏ không', () => {
  const e = new Engine({ hashMB: 4 });
  e.setPosition('4k3/8/8/3q4/8/8/8/3RK3 w - - 0 1');
  assert.equal(e.search({ depth: 4 }), 'd1d5');
});

test('phát hiện hòa do thiếu quân', () => {
  const e = new Engine({ hashMB: 4 });
  e.setPosition('8/8/4k3/8/8/3K4/8/8 w - - 0 1');
  e.search({ depth: 3 });
  assert.equal(e.lastScore, 0);
});

test('UCI end-to-end', async () => {
  const child = spawn(process.execPath, ['src/uci.js'], { cwd: new URL('..', import.meta.url) });
  let out = '';
  child.stdout.on('data', (d) => (out += d));
  child.stdin.write('uci\nisready\nucinewgame\nposition startpos moves e2e4 e7e5\ngo depth 5\n');
  child.stdin.end();
  await new Promise((resolve) => child.on('close', resolve));
  assert.match(out, /uciok/);
  assert.match(out, /readyok/);
  assert.match(out, /bestmove [a-h][1-8][a-h][1-8]/);
});
