// Chọn engine và mở phiên tính toán. Mọi phiên có cùng giao diện: evaluate(request) -> Promise, terminate().
import { prefs } from './prefs.js';

// Bản đăng web (tools/build-web.js) không có máy chủ riêng: Stockfish chạy bằng WASM trong trình duyệt.
export const HOSTED = 'hosted' in document.documentElement.dataset;
export const engines = { stockfish: false, workers: 1 };
export const usingStockfish = () => engines.stockfish && prefs.engine === 'stockfish';

let wasmPool = null;

export async function initEngines() {
  if (HOSTED) {
    const { createWasmPool } = await import('./stockfish-wasm.js');
    wasmPool = createWasmPool();
    Object.assign(engines, { stockfish: true, workers: wasmPool.size });
    return;
  }
  const res = await fetch('/api/engine');
  Object.assign(engines, await res.json());
}

// Engine của dự án, chạy trong Web Worker.
export function createBuiltin() {
  const worker = new Worker(new URL('./analysis-worker.js', import.meta.url), { type: 'module' });
  let pending = null, nextId = 0;
  worker.onmessage = ({ data }) => { if (pending?.id === data.id) pending.resolve(data.result); };
  worker.onerror = (e) => pending?.reject(new Error(e.message || 'Engine gặp lỗi'));
  return {
    evaluate(request) {
      return new Promise((resolve, reject) => {
        pending = { id: ++nextId, resolve, reject };
        worker.postMessage({ ...request, id: nextId });
      });
    },
    terminate: () => worker.terminate(),
  };
}

// Stockfish: WASM ở bản web, hoặc tiến trình thật ở máy chủ cục bộ. live: chỉ một thế nên được dùng nhiều luồng hơn.
export function createStockfish(live) {
  const controller = new AbortController(), { signal } = controller;
  const terminate = () => controller.abort();
  if (HOSTED) return { evaluate: (request) => wasmPool.analyze(request, { signal }), terminate };
  return {
    async evaluate(request) {
      const send = () => fetch('/api/analyze', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...request, live }), signal,
      });
      // Phân tích lặp lại được, nên rớt kết nối thì gửi lại một lần.
      const res = await send().catch((e) => {
        if (signal.aborted) throw e;
        return send();
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      return data.result;
    },
    terminate,
  };
}

export const createEngine = (live) => (usingStockfish() ? createStockfish(live) : createBuiltin());
