// Luồng tìm kiếm: chạy engine tách khỏi luồng đọc lệnh UCI để "stop" có tác dụng ngay.
import { parentPort, workerData } from 'node:worker_threads';
import { Engine } from './engine.js';

const stopFlag = new Int32Array(workerData.stopBuffer);
const engine = new Engine({ hashMB: 16, stopFlag });

parentPort.on('message', (msg) => {
  try {
    if (msg.type === 'newgame') engine.newGame();
    else if (msg.type === 'hash') engine.resize(msg.mb);
    else if (msg.type === 'position') engine.setPosition(msg.fen, msg.moves);
    else if (msg.type === 'go') {
      const move = engine.search(msg.params, (line) => parentPort.postMessage({ type: 'info', line }));
      // "go infinite": theo UCI phải chờ lệnh stop mới trả bestmove.
      if (msg.params.infinite) Atomics.wait(stopFlag, 0, 0);
      parentPort.postMessage({ type: 'bestmove', move });
    }
  } catch (e) {
    parentPort.postMessage({ type: 'error', message: e.message });
    if (msg.type === 'go') parentPort.postMessage({ type: 'bestmove', move: '0000' });
  }
});
