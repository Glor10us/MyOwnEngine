import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Position, START_FEN } from '../src/board.js';
import { parsePgn } from '../src/pgn.js';
import { tacticsIn, moveTactics } from '../src/tactics.js';
import { describeMove, explainMove, planFor } from '../src/coach.js';
import { cleanFen } from '../src/fen.js';
import { OPENINGS, GAMES } from '../src/openings.js';
import { openingOf } from '../src/opening-book.js';
import { BASICS, ENDGAMES, STRATEGY, TACTIC_LESSONS, THEME_GROUPS } from '../src/lessons.js';
import { CODES, KEYS, PUZZLES } from '../src/puzzles.js';

const types = (list) => list.map((t) => t.type);

test('nhận ra đòn có sẵn trên bàn', () => {
  assert.deepEqual(types(tacticsIn(START_FEN)), []);
  assert.equal(tacticsIn('r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1')[0].text, 'mã c7 tấn công cùng lúc vua e8 và xe a8');
  assert.ok(types(tacticsIn('4k3/8/4n3/8/8/8/4R3/4K3 b - - 0 1')).includes('pin'));
  assert.equal(tacticsIn('4q3/8/8/4k3/8/8/8/K3R3 b - - 0 1')[0].type, 'skewer');
  const mate = tacticsIn('6k1/5ppp/8/8/8/8/5PPP/R5K1 b - - 0 1').find((t) => t.type === 'mate');
  assert.deepEqual([mate.by, mate.arrows], [0, ['a1a8']]);
});

test('quân bị ghim không được tính là quân bảo vệ', () => {
  // Mã e6 bị ghim vào vua nên không giữ được d4.
  const list = tacticsIn('4k3/8/4n3/8/3r4/8/1B2R3/4K3 b - - 0 1').filter((t) => t.type === 'hanging' && t.squares[0] === 'd4');
  assert.equal(list[0].by, 0);
});

test('nhận ra đòn do một nước đi tạo ra', () => {
  assert.deepEqual(types(moveTactics('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', 'a1a8')), ['backrank', 'mate']);
  assert.ok(types(moveTactics('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', 'd5c7')).includes('fork'));
  assert.ok(types(moveTactics('4q2k/8/8/8/4N3/8/8/K3R3 w - - 0 1', 'e4f6')).includes('discovered'));
  assert.ok(types(moveTactics('7k/P7/8/8/8/8/8/K7 w - - 0 1', 'a7a8q')).includes('promotion'));
  assert.deepEqual(moveTactics(START_FEN, 'e2e4'), []);
});

test('coach giải thích nước hay và nước dở', () => {
  assert.deepEqual(describeMove(START_FEN, 'e2e4'), ['chiếm trung tâm', 'mở đường cho tượng và hậu']);
  assert.match(planFor(START_FEN)[0], /phát triển mã/);
  const lines = explainMove({
    fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', uci: 'e1e2', judged: { kind: 'mistake' },
    before: { score: { cp: 500 }, best: 'd5c7', pv: ['d5c7'] }, after: { score: { cp: -300 }, best: 'a8a2', pv: ['a8a2'] },
  });
  assert.ok(lines.some((l) => l.includes('Nc7+') && l.includes('đòn đôi')), lines.join(' '));
});

test('kho khai cuộc: mã bài không trùng, mọi biến hợp lệ, nhận đúng tên', () => {
  const ids = [...BASICS, ...OPENINGS, ...GAMES, ...ENDGAMES, ...STRATEGY].map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const o of [...OPENINGS, ...GAMES]) for (const [name, text] of o.lines) assert.ok(parsePgn(text).moves.length >= 7, `${o.id} ${name}`);
  const name = (pgn) => openingOf([START_FEN, ...parsePgn(pgn).moves.map((m) => m.fen)])?.name;
  assert.match(name('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6'), /Sicilian.*Najdorf/);
  assert.match(name('1. e4 e5 2. Nf3 Nc6 3. Bb5'), /Ruy Lopez/);
  assert.match(name('1. e4 e5 2. f4 a6 3. a3'), /Gambit vua/);
});

test('ván mẫu kết thúc bằng chiếu hết', () => {
  for (const g of GAMES) assert.match(parsePgn(g.lines[0][1]).moves.at(-1).san, /#$/);
});

test('thế tàn cuộc và chiến lược hợp lệ', () => {
  for (const { id, fen, side } of [...ENDGAMES, ...STRATEGY]) {
    const pos = new Position(fen);
    assert.ok(pos.legalMoves().length, id);
    assert.ok(!pos.attacked(pos.kingSq[pos.side ^ 1], pos.side), `${id}: bên không tới lượt đang bị chiếu`);
    assert.ok('wb'.includes(side), id);
  }
});

test('bài cơ bản: thế cờ và bài tập đều đi được', () => {
  for (const { id, fen, tasks } of BASICS) {
    assert.ok(new Position(fen), id);
    for (const [start, uci, prompt] of tasks) {
      const pos = new Position(start);
      assert.ok(pos.makeMove(pos.parseMove(uci)), `${id} ${uci}`);
      if (/chiếu hết/i.test(prompt)) assert.ok(pos.inCheck() && !pos.legalMoves().length, `${id} ${uci}`);
    }
  }
});

test('câu đố: nước đi hợp lệ, kết thúc ở nước của người giải, chủ đề có bài giảng', () => {
  const rows = PUZZLES.split('\n');
  assert.ok(rows.length > 5000);
  assert.equal(new Set(rows.map((row) => row.split('|')[0])).size, rows.length);
  for (const row of rows) {
    const [id, fen, line, rating, codes] = row.split('|'), pos = new Position(`${fen} 0 1`), moves = line.split(' '), themes = [...codes].map((c) => KEYS[CODES.indexOf(c)]);
    assert.equal(moves.length % 2, 0, id);
    for (const uci of moves) assert.ok(pos.makeMove(pos.parseMove(uci)), `${id} ${uci}`);
    if (themes.some((name) => name.startsWith('mate'))) assert.ok(pos.inCheck() && !pos.legalMoves().length, id);
    assert.ok(themes.length && themes.every((name) => TACTIC_LESSONS[name]), id);
    assert.ok(Number(rating) > 0, id);
  }
  for (const { group } of Object.values(TACTIC_LESSONS)) assert.ok(THEME_GROUPS[group]);
});

test('làm sạch FEN do người dùng nhập', () => {
  assert.equal(cleanFen(` ${START_FEN} `), START_FEN);
  assert.equal(cleanFen('4k3/8/8/8/8/8/8/4K3'), '4k3/8/8/8/8/8/8/4K3 w - - 0 1');
  assert.equal(cleanFen('4k3/8/8/8/8/8/8/4K3 w KQkq e6 0 1'), '4k3/8/8/8/8/8/8/4K3 w - - 0 1');
  assert.throws(() => cleanFen('8/8/8/8/8/8/8/4K3 w - - 0 1'), /một vua/);
  assert.throws(() => cleanFen('4k3/4R3/8/8/8/8/8/4K3 w - - 0 1'), /bị chiếu/);
  assert.throws(() => cleanFen('xin chào'), /FEN không hợp lệ/);
});
