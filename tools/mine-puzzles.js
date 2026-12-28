#!/usr/bin/env node
// Đào thêm câu đố vào src/puzzles.js: cho engine yếu tự chơi, tìm thế mà Stockfish chỉ thấy MỘT nước thắng, rồi gắn chủ đề.
// Chạy: node tools/mine-puzzles.js [số giây] [số câu tối đa mỗi chủ đề]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { Position, START_FEN } from '../src/board.js';
import { Engine } from '../src/engine.js';
import { parsePgn } from '../src/pgn.js';
import { OPENINGS } from '../src/openings.js';
import { PUZZLES } from '../src/puzzles.js';
import { moveTactics } from '../src/tactics.js';
import { findStockfish, POOL_SIZE } from '../src/stockfish.js';

const SECONDS = Number(process.argv[2]) || 60, PER_THEME = Number(process.argv[3]) || 60;
const OUT = fileURLToPath(new URL('../src/puzzles.js', import.meta.url));
const STARTS = OPENINGS.filter((o) => o.cat !== 'trap').flatMap((o) => o.lines.map((l) => parsePgn(l[1]).moves.map((m) => m.uci)));
const until = Date.now() + SECONDS * 1000;
const found = new Map(PUZZLES.map((p) => [p[0], p])), counts = {};
for (const p of PUZZLES) counts[p[2]] = (counts[p[2]] ?? 0) + 1;
let seen = 0;

function open() {
  const child = spawn(findStockfish(), [], { stdio: ['pipe', 'pipe', 'ignore'], windowsHide: true });
  let onLine = () => {};
  createInterface({ input: child.stdout }).on('line', (l) => onLine(l));
  child.stdin.write('setoption name MultiPV value 2\nsetoption name Hash value 32\n');
  return {
    // Hai nước tốt nhất: [{ win, mate, pv }], win = xác suất thắng của bên đi (0..100).
    top2: (fen, nodes) => new Promise((resolve) => {
      const lines = [];
      onLine = (line) => {
        const m = line.match(/multipv (\d) score (cp|mate) (-?\d+) (?!.*bound).*? pv (.+)$/);
        if (m) {
          const v = Number(m[3]);
          lines[m[1] - 1] = { mate: m[2] === 'mate' ? v : 0, win: m[2] === 'mate' ? (v > 0 ? 100 : 0) : 100 / (1 + Math.exp(-0.00368208 * v)), pv: m[4].split(' ') };
        } else if (line.startsWith('bestmove')) resolve(lines);
      };
      child.stdin.write(`position fen ${fen}\ngo nodes ${nodes}\n`);
    }),
    close: () => child.kill(),
  };
}

// Chỉ một nước đạt mục tiêu.
const unique = ([a, b]) => a && (a.mate > 0 ? !b || b.mate <= 0 : a.win >= 78 && (!b || a.win - b.win >= 28));

async function extend(sf, fen) {
  const pos = new Position(fen), line = [], themes = [];
  let mateIn = 0;
  for (let turn = 0; turn < 4; turn++) {
    const top = await sf.top2(pos.fen(), 350000);
    if (!unique(top)) break;
    if (!turn) mateIn = Math.max(0, top[0].mate);
    if (turn && mateIn && !top[0].mate) break;
    const uci = top[0].pv[0];
    themes.push(...moveTactics(pos.fen(), uci).map((t) => t.type));
    pos.makeMove(pos.parseMove(uci));
    line.push(uci);
    if (!pos.legalMoves().length) break;
    const [reply] = await sf.top2(pos.fen(), 200000);
    pos.makeMove(pos.parseMove(reply.pv[0]));
    line.push(reply.pv[0]);
  }
  if (line.length % 2 === 0) line.pop(); // kết thúc bằng nước của người giải
  const mated = (() => { const p = new Position(fen); line.forEach((u) => p.makeMove(p.parseMove(u))); return p.inCheck() && !p.legalMoves().length; })();
  if (mateIn && !mated) return null;
  return { line, themes: [...new Set(themes)], mateIn };
}

const solver = new Engine({ hashMB: 8 });
function difficulty(fen, line) {
  solver.setPosition(fen);
  let depth = 1;
  for (; depth < 8; depth++) { solver.newGame(); if (solver.search({ depth }) === line[0]) break; }
  return depth;
}

const ORDER = ['promotion', 'removal', 'trapped', 'skewer', 'discovered', 'pin', 'fork', 'sacrifice', 'hanging'];

async function worker() {
  const sf = open(), engine = new Engine({ hashMB: 2 });
  while (Date.now() < until) {
    const start = STARTS[Math.floor(Math.random() * STARTS.length)];
    const pos = new Position();
    for (const u of start.slice(0, 4 + Math.floor(Math.random() * 12))) pos.makeMove(pos.parseMove(u));
    // Một nửa số ván chơi rất ẩu để có nhiều thế chiếu hết.
    const wild = Math.random() < 0.5;
    let last = '', previous = 50;
    for (let ply = 0; ply < 90 && Date.now() < until; ply++) {
      const fen = pos.fen();
      if (!pos.legalMoves().length || pos.half > 30) break;
      const quick = await sf.top2(fen, 15000);
      seen++;
      const recapture = last && quick[0]?.pv[0].slice(2, 4) === last.slice(2, 4);
      if (last && !recapture && (previous < 85 || quick[0].mate > 0) && unique(quick) && !found.has(fen)) {
        const p = await extend(sf, fen);
        const theme = p && (p.mateIn ? (p.mateIn === 1 ? 'mate1' : 'mate2') : ORDER.find((t) => p.themes.includes(t)));
        if (theme && (p.mateIn <= 4) && (counts[theme] ?? 0) < PER_THEME) {
          counts[theme] = (counts[theme] ?? 0) + 1;
          const depth = difficulty(fen, p.line);
          const rating = Math.min(2400, 350 + depth * 130 + ((p.line.length - 1) / 2) * 260 + (p.themes.includes('sacrifice') ? 200 : 0) + (theme === 'mate1' ? -100 : 0));
          found.set(fen, [fen, p.line.join(' '), theme, Math.round(rating), p.themes.filter((t) => t !== theme)]);
        }
      }
      previous = 100 - (quick[0]?.win ?? 50); // của bên sắp đi ở lượt sau
      if (Math.abs(previous - 50) > 47 && Math.random() < (wild ? 0.08 : 0.4)) break;
      engine.setPosition(fen);
      last = engine.pickWeak(wild ? { depth: 1, noise: 350 } : { depth: 2, noise: 60 + Math.random() * 120 });
      pos.makeMove(pos.parseMove(last));
    }
  }
  sf.close();
}

function save() {
  const list = [...found.values()].sort((a, b) => a[3] - b[3]);
  writeFileSync(OUT, `// Tạo tự động bởi tools/mine-puzzles.js, mỗi câu đã được Stockfish xác nhận chỉ có một lời giải.
// [thế cờ, lời giải (UCI, xen kẽ nước đáp của máy), chủ đề, điểm ước lượng, chủ đề phụ]
export const PUZZLES = [\n${list.map((p) => `  ${JSON.stringify(p)},`).join('\n')}\n];\n`);
  return list.length;
}

// Lưu dần để bị ngắt giữa chừng cũng không mất câu đã đào.
const saver = setInterval(save, 20000);
await Promise.all(Array.from({ length: POOL_SIZE }, worker));
clearInterval(saver);
console.log(`${seen} thế đã xem, ${save()} câu đố`, counts);
