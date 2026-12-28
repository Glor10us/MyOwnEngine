#!/usr/bin/env node
// Kiểm tra kho bài học bằng Stockfish: nước hợp lệ, không có nước dở ngoài ý muốn, tàn cuộc đúng mục tiêu.
import { Position, START_FEN } from '../src/board.js';
import { parsePgn } from '../src/pgn.js';
import { winPercent, formatScore } from '../src/analysis.js';
import { OPENINGS, GAMES } from '../src/openings.js';
import { BASICS, ENDGAMES, STRATEGY } from '../src/lessons.js';
import { findStockfish, StockfishPool, POOL_SIZE } from '../src/stockfish.js';

const pool = new StockfishPool(findStockfish(), POOL_SIZE);
const MS = Number(process.argv[2]) || 60;
let problems = 0;
const report = (text) => { problems++; console.log(text); };

// Trong bẫy và gambit có nước dở cố ý: chỉ báo để người viết xem lại.
await Promise.all(OPENINGS.map(async (o) => {
  for (const [name, text] of o.lines) {
    let game;
    try { game = parsePgn(text); } catch (e) { report(`LỖI ${o.id} / ${name}: ${e.message}`); continue; }
    const uci = game.moves.map((m) => m.uci);
    const evals = await Promise.all([...uci, null].map((_, i) => pool.analyze({ fen: START_FEN, moves: uci.slice(0, i), movetime: MS })));
    uci.forEach((_, i) => {
      const loss = (winPercent(evals[i].score) - winPercent(evals[i + 1].score)) * (i % 2 ? -1 : 1);
      if (loss > 9) report(`${o.cat} ${o.id} / ${name}: ${Math.floor(i / 2) + 1}${i % 2 ? '...' : '.'}${game.moves[i].san} mất ${loss.toFixed(0)}% (${formatScore(evals[i].score)} -> ${formatScore(evals[i + 1].score)}), nên ${evals[i].best}`);
    });
    if (o.cat !== 'opening') console.log(`  ${o.id} / ${name}: kết thúc ${formatScore(evals.at(-1).score)}`);
  }
}));
for (const g of GAMES) parsePgn(g.lines[0][1]);
// Bài tập cơ bản: nước được chấm đúng phải là nước máy cũng thấy tốt.
await Promise.all(BASICS.flatMap(({ id, tasks }) => tasks.map(async ([fen, uci]) => {
  const [a, b] = await Promise.all([pool.analyze({ fen, movetime: 300 }), pool.analyze({ fen, moves: [uci], movetime: 300 })]);
  const loss = winPercent(a.score) - winPercent(b.score);
  if (loss > 5) report(`CƠ BẢN ${id}: ${uci} mất ${loss.toFixed(0)}%, nên ${a.best}`);
})));
await Promise.all(ENDGAMES.map(async (e) => {
  const { score } = await pool.analyze({ fen: e.fen, movetime: 2000 });
  const win = score.mate !== undefined ? score.winner === e.side : score.cp * (e.side === 'w' ? 1 : -1) > 150;
  const draw = score.cp !== undefined && Math.abs(score.cp) < 120;
  if (!(e.goal === 'win' ? win : draw)) report(`TÀN CUỘC ${e.id}: cần ${e.goal}, máy chấm ${formatScore(score)}`);
}));
await Promise.all(STRATEGY.map(async (s) => {
  new Position(s.fen);
  console.log(`  ${s.id}: ${formatScore((await pool.analyze({ fen: s.fen, movetime: 300 })).score)}`);
}));
pool.close();
console.log(`${OPENINGS.reduce((n, o) => n + o.lines.length, 0)} biến, ${ENDGAMES.length} tàn cuộc, ${problems} chỗ cần xem`);
