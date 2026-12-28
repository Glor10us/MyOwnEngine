// Stockfish bản nhẹ (WASM, một luồng) chạy trong Web Worker. Chỉ dùng ở bản đăng web.
import { UciPool } from '../src/uci-pool.js';

const ENGINE_URL = new URL('./vendor/stockfish/stockfish-19-lite-single.js', import.meta.url);

function connect(onLine, onFail) {
  const worker = new Worker(ENGINE_URL);
  worker.onmessage = ({ data }) => { for (const line of String(data).split('\n')) onLine(line); };
  worker.onerror = onFail;
  return { send: (line) => worker.postMessage(line), kill: () => worker.terminate() };
}

export function createWasmPool() {
  const size = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 2) - 1));
  return new UciPool(connect, size, 32);
}
