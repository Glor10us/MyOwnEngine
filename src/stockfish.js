// Chạy Stockfish (chương trình ngoài) qua giao thức UCI và phân tích theo yêu cầu từ giao diện.
import { spawn } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { UciPool } from './uci-pool.js';

const ENGINE_DIR = fileURLToPath(new URL('../engines/stockfish', import.meta.url));
export const POOL_SIZE = Math.max(1, Math.min(6, availableParallelism() - 1));

// Biến môi trường STOCKFISH_PATH, hoặc tệp stockfish* trong engines/stockfish.
export function findStockfish() {
  if (process.env.STOCKFISH_PATH) return existsSync(process.env.STOCKFISH_PATH) ? process.env.STOCKFISH_PATH : null;
  if (!existsSync(ENGINE_DIR)) return null;
  const pattern = process.platform === 'win32' ? /^stockfish.*\.exe$/i : /^stockfish[^.]*$/i;
  const hit = readdirSync(ENGINE_DIR, { recursive: true, withFileTypes: true })
    .find((e) => e.isFile() && pattern.test(e.name));
  return hit ? join(hit.parentPath ?? hit.path, hit.name) : null;
}

// Mở tiến trình Stockfish và nối stdin/stdout của nó vào UciPool.
const spawnEngine = (path) => (onLine, onFail) => {
  const child = spawn(path, [], { stdio: ['pipe', 'pipe', 'ignore'], windowsHide: true });
  child.on('error', onFail);
  child.on('exit', onFail);
  child.stdin.on('error', onFail);
  createInterface({ input: child.stdout }).on('line', onLine);
  return { send: (line) => child.stdin.write(line + '\n'), kill: () => child.kill() };
};

export class StockfishPool extends UciPool {
  constructor(path, size = POOL_SIZE) {
    super(spawnEngine(path), size);
  }
}
