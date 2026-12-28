// Tìm kiếm: lặp sâu dần, negamax alpha-beta + PVS, bảng băm, nước null, LMR, killer/history, quiescence.
import { Position, START_FEN, WHITE, P, N, B, R, Q, K, F_CAP, F_EP } from './board.js';
import { evaluate, VALUE } from './eval.js';

export const MAX_PLY = 100;
export const MATE = 30000;
export const MATE_BOUND = MATE - MAX_PLY - 1;
const INF = 32000;
const ASPIRATION = 30; // nửa bề rộng cửa sổ quanh điểm của độ sâu trước

// Số tầng giảm khi thử nước xếp sau (LMR), theo độ sâu và thứ tự nước.
const LMR = Array.from({ length: 64 }, (_, d) => Int8Array.from({ length: 64 }, (_, i) =>
  (d && i ? Math.floor(0.5 + (Math.log(d) * Math.log(i)) / 2.2) : 0)));

const EXACT = 0, LOWER = 1, UPPER = 2;

const SEE_KNIGHT = [14, 18, 31, 33, -14, -18, -31, -33];
const SEE_LINES = [15, 17, -15, -17, 1, -1, 16, -16]; // 4 hướng chéo, rồi 4 hướng thẳng

export class Engine {
  constructor({ hashMB = 16, stopFlag = null } = {}) {
    this.pos = new Position();
    this.stopFlag = stopFlag || new Int32Array(1);
    this.killers = Array.from({ length: MAX_PLY + 2 }, () => [0, 0]);
    this.history = new Int32Array(2 * 16384);
    this.pv = Array.from({ length: MAX_PLY + 2 }, () => new Int32Array(MAX_PLY + 2));
    this.pvLen = new Int32Array(MAX_PLY + 2);
    this.seeGain = new Int32Array(40);
    this.seeRemoved = new Int32Array(80);
    this.resize(hashMB);
  }

  resize(mb) {
    let entries = 1 << 10;
    while (entries * 2 * 20 <= mb * 1048576) entries *= 2;
    this.ttMask = entries - 1;
    this.ttHi = new Int32Array(entries);
    this.ttLo = new Int32Array(entries);
    this.ttMv = new Int32Array(entries);
    this.ttScore = new Int32Array(entries);
    this.ttDepth = new Int8Array(entries);
    this.ttFlag = new Int8Array(entries);
  }

  newGame() {
    this.ttHi.fill(0); this.ttLo.fill(0); this.ttDepth.fill(0);
    this.history.fill(0);
  }

  setPosition(fen = START_FEN, moves = []) {
    this.pos.setFen(fen);
    for (const str of moves) {
      const m = this.pos.parseMove(str);
      if (!m || !this.pos.makeMove(m)) break;
    }
  }

  // params: depth, movetime, wtime, btime, winc, binc, movestogo, nodes, infinite. Trả về nước đi dạng "e2e4".
  search(params = {}, emit = () => {}) {
    const pos = this.pos;
    this.startTime = Date.now();
    this.nodes = 0;
    this.stop = false;
    this.canStop = false;
    this.maxNodes = params.nodes || Infinity;
    for (const k of this.killers) { k[0] = 0; k[1] = 0; }
    this.history.fill(0);

    let soft = Infinity, hard = Infinity;
    const myTime = pos.side === WHITE ? params.wtime : params.btime;
    const inc = (pos.side === WHITE ? params.winc : params.binc) || 0;
    if (params.movetime) {
      hard = soft = Math.max(1, params.movetime - 20);
    } else if (myTime != null && !params.infinite) {
      const togo = params.movestogo || 30;
      soft = myTime / togo + inc * 0.8;
      hard = Math.max(1, Math.min(soft * 4, myTime * 0.7) - 30);
      soft = Math.min(soft, hard);
    }
    this.hardLimit = hard;
    const maxDepth = Math.min(params.depth || MAX_PLY, MAX_PLY);

    const rootMoves = pos.legalMoves();
    if (!rootMoves.length) return '0000';
    let best = rootMoves[0];
    let bestScore = 0;

    for (let depth = 1; depth <= maxDepth; depth++) {
      const score = this.searchRoot(depth, bestScore);
      if (this.pvLen[0] > 0) best = this.pv[0][0];
      if (this.stop) break;
      bestScore = score;
      this.canStop = true;
      const elapsed = Date.now() - this.startTime;
      emit(this.infoLine(depth, score, elapsed));
      if (Math.abs(score) > MATE_BOUND && depth > MATE - Math.abs(score)) break;
      if (elapsed >= soft * 0.6 || this.nodes >= this.maxNodes) break;
    }
    this.lastScore = bestScore + 0; // +0 để -0 thành 0
    this.lastNodes = this.nodes;
    return pos.toUci(best);
  }

  // Tìm trong cửa sổ hẹp quanh điểm trước; trượt ra ngoài thì nới dần.
  searchRoot(depth, previous) {
    let delta = ASPIRATION;
    let alpha = depth >= 5 ? previous - delta : -INF;
    let beta = depth >= 5 ? previous + delta : INF;
    for (;;) {
      this.pvLen[0] = 0;
      const score = this.negamax(depth, Math.max(alpha, -INF), Math.min(beta, INF), 0, false);
      if (this.stop) return score;
      if (score <= alpha && alpha > -INF) alpha = delta > 500 ? -INF : score - delta;
      else if (score >= beta && beta < INF) beta = delta > 500 ? INF : score + delta;
      else return score;
      delta *= 3;
    }
  }

  // Chọn nước kiểu người mới: nhìn nông rồi cộng sai số ngẫu nhiên (centipawn) vào điểm từng nước.
  pickWeak({ depth = 1, noise = 100 } = {}, random = Math.random) {
    const pos = this.pos;
    this.nodes = 0;
    this.stop = false;
    this.canStop = false;
    let best = 0, bestScore = -Infinity;
    for (const m of pos.legalMoves()) {
      pos.makeMove(m);
      const score = -this.negamax(depth - 1, -INF, INF, 1, false) + (random() + random() - 1) * noise;
      pos.unmakeMove();
      if (score > bestScore) { best = m; bestScore = score; }
    }
    return best ? pos.toUci(best) : '0000';
  }

  infoLine(depth, score, elapsed) {
    const pv = [];
    for (let i = 0; i < this.pvLen[0]; i++) pv.push(this.pos.toUci(this.pv[0][i]));
    let sc;
    if (Math.abs(score) > MATE_BOUND) {
      const plies = MATE - Math.abs(score);
      sc = `mate ${score > 0 ? Math.ceil(plies / 2) : -Math.ceil(plies / 2)}`;
    } else sc = `cp ${score}`;
    const nps = elapsed > 0 ? Math.round((this.nodes * 1000) / elapsed) : this.nodes;
    return `info depth ${depth} score ${sc} nodes ${this.nodes} nps ${nps} time ${elapsed} pv ${pv.join(' ')}`;
  }

  checkTime() {
    if (Atomics.load(this.stopFlag, 0)) this.stop = true;
    else if (Date.now() - this.startTime >= this.hardLimit || this.nodes >= this.maxNodes) this.stop = true;
  }

  scoreMove(m, ttMove, ply) {
    if (m === ttMove) return 1000000;
    const sq = this.pos.sq;
    const fl = m >> 17, promo = (m >> 14) & 7;
    if (fl & F_CAP) {
      const victim = fl & F_EP ? P : sq[(m >> 7) & 127] & 7;
      return 100000 + victim * 100 - (sq[m & 127] & 7) + promo * 10;
    }
    if (promo) return 95000 + promo;
    const k = this.killers[ply];
    if (m === k[0]) return 90000;
    if (m === k[1]) return 80000;
    return this.history[(this.pos.side << 14) | ((m & 127) << 7) | ((m >> 7) & 127)];
  }

  orderMoves(moves, ttMove, ply) {
    const scores = new Array(moves.length);
    for (let i = 0; i < moves.length; i++) scores[i] = this.scoreMove(moves[i], ttMove, ply);
    return scores;
  }

  negamax(depth, alpha, beta, ply, nullOk) {
    const pos = this.pos;
    this.pvLen[ply] = ply;
    if ((++this.nodes & 2047) === 0 && this.canStop) this.checkTime();
    if (this.stop) return 0;

    const isPv = beta - alpha > 1;
    if (ply > 0) {
      if (pos.half >= 100 || pos.isRepetition()) return 0;
      alpha = Math.max(alpha, -MATE + ply);
      beta = Math.min(beta, MATE - ply - 1);
      if (alpha >= beta) return alpha;
    }
    const inCheck = pos.inCheck();
    if (inCheck) depth++;
    if (depth <= 0) return this.quiesce(alpha, beta, ply);
    if (ply >= MAX_PLY) return evaluate(pos);

    const idx = pos.lo & this.ttMask;
    let ttMove = 0;
    if (this.ttHi[idx] === pos.hi && this.ttLo[idx] === pos.lo && this.ttDepth[idx] > 0) {
      ttMove = this.ttMv[idx];
      if (ply > 0 && !isPv && this.ttDepth[idx] >= depth) {
        let s = this.ttScore[idx];
        if (s > MATE_BOUND) s -= ply; else if (s < -MATE_BOUND) s += ply;
        const f = this.ttFlag[idx];
        if (f === EXACT || (f === LOWER && s >= beta) || (f === UPPER && s <= alpha)) return s;
      }
    }

    let staticEval = 0;
    const pruneOk = !inCheck && !isPv && Math.abs(beta) < MATE_BOUND;
    if (pruneOk && depth <= 3) {
      staticEval = evaluate(pos);
      if (staticEval - 150 * depth >= beta) return staticEval; // reverse futility
    }
    if (pruneOk && nullOk && depth >= 3 && pos.hasNonPawn(pos.side)) {
      pos.makeNull();
      const r = 2 + (depth >= 6 ? 1 : 0) + (depth >= 10 ? 1 : 0);
      const s = -this.negamax(depth - 1 - r, -beta, -beta + 1, ply + 1, false);
      pos.unmakeNull();
      if (this.stop) return 0;
      if (s >= beta) return s > MATE_BOUND ? beta : s;
    }
    const futile = pruneOk && depth <= 2 && staticEval + 200 * depth <= alpha;

    const moves = pos.generate();
    const scores = this.orderMoves(moves, ttMove, ply);
    const origAlpha = alpha;
    let best = -INF, bestMove = 0, legal = 0;

    for (let i = 0; i < moves.length; i++) {
      let bi = i;
      for (let j = i + 1; j < moves.length; j++) if (scores[j] > scores[bi]) bi = j;
      const m = moves[bi];
      moves[bi] = moves[i]; scores[bi] = scores[i];

      const quiet = !(m >> 17 & F_CAP) && !((m >> 14) & 7);
      if (!pos.makeMove(m)) continue;
      legal++;
      const givesCheck = pos.inCheck();
      if (futile && legal > 1 && quiet && !givesCheck) { pos.unmakeMove(); continue; }

      let score;
      if (legal === 1) {
        score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true);
      } else {
        let r = 0;
        if (depth >= 3 && legal > 3 && quiet && !inCheck && !givesCheck) {
          r = LMR[Math.min(depth, 63)][Math.min(legal, 63)];
          if (isPv && r > 0) r--;
          r = Math.min(r, depth - 2);
        }
        score = -this.negamax(depth - 1 - r, -alpha - 1, -alpha, ply + 1, true);
        if (score > alpha && r > 0) score = -this.negamax(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (score > alpha && score < beta) score = -this.negamax(depth - 1, -beta, -alpha, ply + 1, true);
      }
      pos.unmakeMove();
      if (this.stop) return 0;

      if (score > best) {
        best = score;
        bestMove = m;
        if (score > alpha) {
          alpha = score;
          const pv = this.pv[ply], child = this.pv[ply + 1];
          pv[ply] = m;
          for (let k = ply + 1; k < this.pvLen[ply + 1]; k++) pv[k] = child[k];
          this.pvLen[ply] = Math.max(this.pvLen[ply + 1], ply + 1);
          if (alpha >= beta) {
            if (quiet) {
              const kl = this.killers[ply];
              if (kl[0] !== m) { kl[1] = kl[0]; kl[0] = m; }
              const h = (pos.side << 14) | ((m & 127) << 7) | ((m >> 7) & 127);
              this.history[h] = Math.min(60000, this.history[h] + depth * depth);
            }
            break;
          }
        }
      }
    }

    if (legal === 0) return inCheck ? -MATE + ply : 0;

    let s = best;
    if (s > MATE_BOUND) s += ply; else if (s < -MATE_BOUND) s -= ply;
    this.ttHi[idx] = pos.hi; this.ttLo[idx] = pos.lo;
    this.ttMv[idx] = bestMove; this.ttScore[idx] = s; this.ttDepth[idx] = depth;
    this.ttFlag[idx] = best <= origAlpha ? UPPER : best >= beta ? LOWER : EXACT;
    return best;
  }

  // Điểm được/mất (centipawn) khi hai bên lần lượt ăn quân ở ô đích, luôn dùng quân rẻ nhất trước.
  see(m) {
    const pos = this.pos, sq = pos.sq;
    const from = m & 127, to = (m >> 7) & 127;
    const gain = this.seeGain;
    const removed = this.seeRemoved;
    let count = 0, d = 0;
    let side = pos.side;
    let attacker = from;
    gain[0] = (m >> 17) & F_EP ? VALUE[P] : VALUE[sq[to] & 7];
    while (attacker >= 0) {
      const piece = sq[attacker];
      removed[count++] = attacker;
      removed[count++] = piece;
      sq[attacker] = 0; // nhấc quân ra để lộ quân trượt đứng sau
      side ^= 1;
      attacker = this.cheapestAttacker(to, side);
      if (attacker < 0) break;
      // Vua không được ăn vào ô còn bị bảo vệ.
      if ((sq[attacker] & 7) === K && this.cheapestAttacker(to, side ^ 1) >= 0) break;
      d++;
      gain[d] = ((piece & 7) === K ? 10000 : VALUE[piece & 7]) - gain[d - 1];
    }
    while (count > 0) { const piece = removed[--count]; sq[removed[--count]] = piece; }
    while (d > 0) { gain[d - 1] = -Math.max(-gain[d - 1], gain[d]); d--; }
    return gain[0];
  }

  cheapestAttacker(to, side) {
    const sq = this.pos.sq, c = side << 3;
    const behind = to - (side === WHITE ? 16 : -16);
    if (!((behind - 1) & 0x88) && sq[behind - 1] === (P | c)) return behind - 1;
    if (!((behind + 1) & 0x88) && sq[behind + 1] === (P | c)) return behind + 1;
    let best = -1, bestType = 7;
    for (let i = 0; i < 8; i++) {
      const s = to + SEE_KNIGHT[i];
      if (!(s & 0x88) && sq[s] === (N | c)) return s;
      const step = SEE_LINES[i];
      for (let t = to + step, first = true; !(t & 0x88); t += step, first = false) {
        const p = sq[t];
        if (!p) continue;
        if ((p >> 3) === side) {
          const type = p & 7;
          const hits = type === Q || type === (i < 4 ? B : R) || (type === K && first);
          if (hits && type < bestType) { best = t; bestType = type; }
        }
        break;
      }
    }
    return best;
  }

  quiesce(alpha, beta, ply) {
    const pos = this.pos;
    this.pvLen[ply] = ply;
    if ((++this.nodes & 2047) === 0 && this.canStop) this.checkTime();
    if (this.stop) return 0;
    if (ply >= MAX_PLY) return evaluate(pos);
    if (pos.half >= 100 || pos.isRepetition()) return 0;

    const inCheck = pos.inCheck();
    let best;
    let stand = -INF;
    if (inCheck) best = -MATE + ply;
    else {
      stand = evaluate(pos);
      if (stand >= beta) return stand;
      if (stand > alpha) alpha = stand;
      best = stand;
    }
    const moves = pos.generate(!inCheck);
    const scores = this.orderMoves(moves, 0, ply);
    for (let i = 0; i < moves.length; i++) {
      let bi = i;
      for (let j = i + 1; j < moves.length; j++) if (scores[j] > scores[bi]) bi = j;
      const m = moves[bi];
      moves[bi] = moves[i]; scores[bi] = scores[i];

      if (!inCheck) {
        const victim = (m >> 17) & F_EP ? P : pos.sq[(m >> 7) & 127] & 7;
        if (stand + VALUE[victim] + 200 < alpha && !((m >> 14) & 7)) continue; // delta pruning
        // Ăn quân bằng quân đắt hơn mà lỗ thì bỏ qua.
        if (victim && VALUE[victim] < VALUE[pos.sq[m & 127] & 7] && this.see(m) < 0) continue;
      }
      if (!pos.makeMove(m)) continue;
      const score = -this.quiesce(-beta, -alpha, ply + 1);
      pos.unmakeMove();
      if (this.stop) return 0;
      if (score > best) {
        best = score;
        if (score > alpha) {
          alpha = score;
          if (alpha >= beta) break;
        }
      }
    }
    return best;
  }
}
