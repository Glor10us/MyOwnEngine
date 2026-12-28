#!/usr/bin/env node
// Giao thức UCI qua stdin/stdout. Dùng với Cute Chess, Arena, Lichess-bot, v.v.
import { Worker } from 'node:worker_threads';
import { createInterface } from 'node:readline';
import { Position, START_FEN } from './board.js';

const stopBuffer = new SharedArrayBuffer(4);
const stopFlag = new Int32Array(stopBuffer);
const worker = new Worker(new URL('./worker.js', import.meta.url), { workerData: { stopBuffer } });

let searching = false;
let quitWhenIdle = false;
const out = (s) => process.stdout.write(s + '\n');

worker.on('message', (msg) => {
  if (msg.type === 'info') out(msg.line);
  else if (msg.type === 'error') out(`info string lỗi: ${msg.message}`);
  else if (msg.type === 'bestmove') {
    searching = false;
    out(`bestmove ${msg.move}`);
    if (quitWhenIdle) quit();
  }
});

function quit() {
  worker.terminate().finally(() => process.exit(0));
}

function parseGo(tokens) {
  const params = {};
  const numeric = ['depth', 'movetime', 'wtime', 'btime', 'winc', 'binc', 'movestogo', 'nodes'];
  for (let i = 0; i < tokens.length; i++) {
    if (numeric.includes(tokens[i])) params[tokens[i]] = +tokens[++i];
    else if (tokens[i] === 'infinite') params.infinite = true;
  }
  return params;
}

function handle(line) {
  const tokens = line.trim().split(/\s+/);
  const cmd = tokens[0];
  if (cmd === 'uci') {
    out('id name MyOwnEngine 1.0');
    out('id author Claude Code');
    out('option name Hash type spin default 16 min 1 max 1024');
    out('uciok');
  } else if (cmd === 'isready') out('readyok');
  else if (cmd === 'ucinewgame') worker.postMessage({ type: 'newgame' });
  else if (cmd === 'setoption') {
    const name = tokens.indexOf('name'), value = tokens.indexOf('value');
    if (name >= 0 && value > name && tokens.slice(name + 1, value).join(' ').toLowerCase() === 'hash') {
      const mb = Math.min(1024, Math.max(1, +tokens[value + 1] || 16));
      worker.postMessage({ type: 'hash', mb });
    }
  } else if (cmd === 'position') {
    let i = 1, fen = START_FEN;
    if (tokens[i] === 'startpos') i++;
    else if (tokens[i] === 'fen') {
      const end = tokens.indexOf('moves');
      fen = tokens.slice(i + 1, end < 0 ? undefined : end).join(' ');
      i = end < 0 ? tokens.length : end;
    }
    const moves = tokens[i] === 'moves' ? tokens.slice(i + 1) : [];
    worker.postMessage({ type: 'position', fen, moves });
  } else if (cmd === 'go') {
    if (tokens[1] === 'perft') return perft(+tokens[2] || 1);
    stopFlag[0] = 0;
    searching = true;
    worker.postMessage({ type: 'go', params: parseGo(tokens.slice(1)) });
  } else if (cmd === 'stop') Atomics.store(stopFlag, 0, 1);
  else if (cmd === 'quit') quit();
}

// "go perft N" để kiểm tra bộ sinh nước đi (chạy trên thế bắt đầu hoặc FEN gần nhất qua lệnh "fen").
let perftFen = START_FEN;
function perft(depth) {
  const pos = new Position(perftFen);
  const t = Date.now();
  const div = pos.divide(depth);
  let total = 0;
  for (const [m, n] of Object.entries(div)) { out(`${m}: ${n}`); total += n; }
  out(`\nNodes searched: ${total} (${Date.now() - t} ms)`);
}

const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  const t = line.trim();
  if (t.startsWith('position')) {
    const m = t.match(/^position\s+fen\s+(.+?)(\s+moves\b.*)?$/);
    perftFen = m ? m[1] : START_FEN;
  }
  if (t) handle(t);
});
rl.on('close', () => {
  if (searching) quitWhenIdle = true;
  else quit();
});
