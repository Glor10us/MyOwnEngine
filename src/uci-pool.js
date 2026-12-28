// Điều khiển một nhóm engine UCI, không phụ thuộc cách chạy: tiến trình ngoài (Node) hay Web Worker (trình duyệt).
import { Position } from './board.js';

// connect(onLine, onFail) mở engine và trả về { send(line), kill() }.
class UciEngine {
  constructor(connect, hashMB) {
    this.threads = 1;
    this.elo = 0; // 0 = không giới hạn sức
    this.multipv = 1;
    this.dead = false;
    this.listener = null;
    this.link = connect((line) => this.listener?.(line), () => {
      this.dead = true;
      this.listener?.(null);
    });
    this.ready = this.command(['uci'], 'uciok')
      .then(() => this.command([`setoption name Hash value ${hashMB}`, 'isready'], 'readyok'));
  }

  // Gửi các lệnh rồi chờ dòng bắt đầu bằng `until`; mỗi dòng nhận được đưa cho onLine.
  command(lines, until, onLine) {
    return new Promise((resolve, reject) => {
      if (this.dead) return reject(new Error('Stockfish đã dừng'));
      this.listener = (line) => {
        if (line === null) return reject(new Error('Stockfish đã dừng'));
        onLine?.(line);
        if (line.startsWith(until)) {
          this.listener = null;
          resolve(line);
        }
      };
      for (const l of lines) this.send(l);
    });
  }

  send(line) {
    if (!this.dead) this.link.send(line);
  }

  kill() {
    this.link.kill();
  }
}

const toWhite = (kind, value, side) => {
  const other = side === 'w' ? 'b' : 'w';
  if (kind === 'mate') return { mate: Math.abs(value), winner: value > 0 ? side : other };
  return { cp: side === 'w' ? value : -value };
};

// Giới hạn sức hợp lệ của Stockfish; 0 nếu không yêu cầu.
const limitElo = (elo) => (Number.isFinite(elo) ? Math.round(Math.max(1320, Math.min(3190, elo))) : 0);

const clamp = (v, lo, hi) => Math.round(Math.max(lo, Math.min(hi, v)));

// "info depth 12 … multipv 2 score cp 31 … pv e2e4 e7e5"; bỏ các dòng chỉ báo cận trên/cận dưới.
function parseInfo(line) {
  if (!line.startsWith('info ') || /\b(?:lower|upper)bound\b/.test(line)) return null;
  const m = line.match(/\bdepth (\d+) .*?\bscore (cp|mate) (-?\d+).*? pv (.+)$/);
  if (!m) return null;
  return { depth: Number(m[1]), kind: m[2], value: Number(m[3]), pv: m[4].trim().split(' '), rank: Number(line.match(/ multipv (\d+) /)?.[1] ?? 1) };
}

// Kiểm tra dữ liệu vào và dựng lại từ đầu, để không chuỗi lạ nào lọt được vào lệnh UCI.
function prepare({ fen, moves = [], movetime, depth, multipv }) {
  if (typeof fen !== 'string' || !Array.isArray(moves) || moves.length > 2000) throw new TypeError('Yêu cầu không hợp lệ');
  const pos = new Position(fen);
  const start = pos.fen();
  for (const str of moves) {
    const m = pos.parseMove(str);
    if (!m) throw new TypeError('Nước đi không hợp lệ');
    pos.makeMove(m);
  }
  const command = `position fen ${start}${moves.length ? ` moves ${moves.join(' ')}` : ''}`;
  const limit = Number.isFinite(depth) ? ` depth ${clamp(depth, 1, 60)}` : '';
  return { pos, command, go: `go movetime ${clamp(Number(movetime) || 500, 50, 30000)}${limit}`, multipv: clamp(Number(multipv) || 1, 1, 5) };
}

export class UciPool {
  constructor(connect, size, hashMB = 128) {
    this.connect = connect;
    this.size = size;
    this.hashMB = hashMB;
    this.all = new Set();
    this.idle = [];
    this.waiting = [];
  }

  async acquire() {
    if (this.idle.length) return this.idle.pop();
    if (this.all.size < this.size) {
      const proc = new UciEngine(this.connect, this.hashMB);
      this.all.add(proc);
      try {
        await proc.ready;
      } catch (e) {
        this.release(proc);
        throw e;
      }
      return proc;
    }
    return new Promise((resolve) => this.waiting.push(resolve));
  }

  release(proc) {
    if (proc.dead) {
      this.all.delete(proc);
      // Nhường chỗ cho một tiến trình mới nếu còn việc đang chờ.
      const next = this.waiting.shift();
      if (next) this.acquire().then(next);
    } else if (this.waiting.length) this.waiting.shift()(proc);
    else this.idle.push(proc);
  }

  // Trả về cùng dạng kết quả với engine trong trình duyệt: { score (phía Trắng), best, pv, depth }.
  // request.multipv > 1 thì có thêm lines: các biến tốt nhất, mỗi biến { score, pv, depth }.
  // request.depth: dừng sớm khi đủ độ sâu, movetime vẫn là giới hạn trên.
  async analyze(request, { signal, threads = 1 } = {}) {
    const { pos, command, go, multipv } = prepare(request);
    const side = pos.side === 0 ? 'w' : 'b';
    const elo = limitElo(request.elo);
    if (!pos.legalMoves().length) {
      const score = pos.inCheck() ? { mate: 0, winner: side === 'w' ? 'b' : 'w' } : { cp: 0 };
      return { score, best: null, pv: [], depth: 0 };
    }

    const proc = await this.acquire();
    const stop = () => proc.send('stop');
    try {
      if (signal?.aborted) return null;
      const setup = [];
      if (proc.threads !== threads) setup.push(`setoption name Threads value ${(proc.threads = threads)}`);
      if (proc.elo !== elo) {
        setup.push(`setoption name UCI_LimitStrength value ${elo > 0}`);
        if (elo) setup.push(`setoption name UCI_Elo value ${elo}`);
        proc.elo = elo;
      }
      if (proc.multipv !== multipv) setup.push(`setoption name MultiPV value ${(proc.multipv = multipv)}`);
      const infos = [];
      const done = proc.command([...setup, command, go], 'bestmove', (line) => {
        const info = parseInfo(line);
        if (info) infos[info.rank - 1] = info;
      });
      signal?.addEventListener('abort', stop);
      const best = (await done).split(' ')[1];
      const info = infos[0];
      // Bị hủy ngay thì Stockfish chưa kịp báo điểm; không ai còn chờ kết quả này.
      if (!info && signal?.aborted) return null;
      if (!info) throw new Error('Stockfish không trả về đánh giá');
      const line = (i) => ({ score: toWhite(i.kind, i.value, side), pv: i.pv, depth: i.depth });
      return {
        score: toWhite(info.kind, info.value, side), best, pv: info.pv[0] === best ? info.pv : [best], depth: info.depth,
        ...(multipv > 1 && { lines: infos.filter(Boolean).map(line) }),
      };
    } finally {
      signal?.removeEventListener('abort', stop);
      this.release(proc);
    }
  }

  close() {
    for (const proc of this.all) proc.kill();
    this.all.clear();
    this.idle = [];
  }
}
