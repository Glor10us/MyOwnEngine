#!/usr/bin/env node
// Chơi thử với engine ngay trong terminal: gõ nước đi dạng "e2e4" (phong cấp "e7e8q"). "quit" để thoát.
import { createInterface } from 'node:readline';
import { Engine } from './engine.js';
import { WHITE } from './board.js';

const engine = new Engine({ hashMB: 32 });
const pos = engine.pos;
const humanSide = process.argv.includes('--black') ? 1 : 0;
const movetime = +(process.argv.find((a) => a.startsWith('--ms='))?.slice(5) || 1000);

function over() {
  if (pos.legalMoves().length === 0) {
    console.log(pos.inCheck() ? `Chiếu hết! ${pos.side === WHITE ? 'Đen' : 'Trắng'} thắng.` : 'Hòa (hết nước đi).');
    return true;
  }
  if (pos.half >= 100 || pos.isRepetition()) { console.log('Hòa.'); return true; }
  return false;
}

function engineMove() {
  const mv = engine.search({ movetime });
  console.log(`Máy đi: ${mv}  (điểm ${engine.lastScore} cp)`);
  pos.makeMove(pos.parseMove(mv));
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const show = () => console.log('\n' + pos.toString());

if (humanSide === 1) engineMove();
show();
rl.setPrompt('Nước đi của bạn> ');
rl.prompt();
rl.on('line', (line) => {
  const text = line.trim();
  if (text === 'quit') return rl.close();
  const m = pos.parseMove(text);
  if (!m) { console.log('Nước đi không hợp lệ.'); return rl.prompt(); }
  pos.makeMove(m);
  if (!over()) { engineMove(); over(); }
  show();
  rl.prompt();
});
