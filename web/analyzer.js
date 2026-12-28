// Phân tích cả ván: chia các thế cho nhiều engine, chấm từng nước, nhớ kết quả để lần sau mở ra là có ngay.
import { isBad } from '../src/analysis.js';
import { loadOpeningNames } from '../src/opening-book.js';
import { judgeAround } from '../src/review.js';
import { createEngine, engines, usingStockfish } from './engines.js';
import { prefs } from './prefs.js';
import { gameId, loadReview, reviewKey, saveReview } from './store.js';

// Mỗi lượt: độ sâu cần đạt, thời gian tối đa mỗi thế. critical: chỉ tính lại quanh các nước đáng chú ý.
const PLANS = {
  fast: [{ depth: 11, ms: 300 }],
  smart: [{ depth: 14, ms: 700 }, { depth: 20, ms: 2500, critical: true }],
  deep: [{ depth: 20, ms: 3000 }],
};
const CRITICAL_MOVES = 16; // ván nhiều biến động cũng không bị chậm quá

export function createAnalyzer({ state, render, onDone, onError }) {
  let pool = [];

  function stop() {
    pool.forEach((w) => w.terminate());
    pool = [];
    state.analyzing = null;
  }

  // Dùng lại kết quả đã lưu, nếu có.
  function restore() {
    const evals = loadReview(reviewKey(state.game, usingStockfish()));
    if (!evals) return false;
    state.evals = evals;
    state.judged = [];
    for (let i = 0; i < evals.length; i++) judgeAround(state.game, state.evals, state.judged, i);
    return true;
  }

  // fresh: bỏ kết quả cũ, tính lại từ đầu.
  async function start({ fresh = false } = {}) {
    stop();
    const { game } = state;
    if (!game?.moves.length) return;
    await loadOpeningNames().catch(() => {}); // thiếu bộ tên thì vẫn chấm được bằng kho học
    if (state.game !== game) return;
    if (!fresh && restore()) { onDone(true); return; }
    state.evals = [];
    state.judged = [];
    const uci = game.moves.map((m) => m.uci), total = uci.length + 1;
    const limit = usingStockfish() ? engines.workers : Math.min(6, (navigator.hardwareConcurrency || 2) - 1);
    const workers = pool = Array.from({ length: Math.max(1, Math.min(limit, total)) }, () => createEngine(false));
    const plan = PLANS[prefs.speed] ?? PLANS.smart;
    state.analyzing = { done: 0, note: '' };
    render();

    const run = async (indices, { depth, ms }, from, to) => {
      const queue = [...indices];
      let done = 0;
      await Promise.all(workers.map(async (worker) => {
        while (queue.length && pool === workers) {
          const i = queue.shift();
          const result = await worker.evaluate({ fen: game.startFen, moves: uci.slice(0, i), movetime: ms, depth, multipv: 2 });
          if (pool !== workers || !result) return;
          state.evals[i] = result;
          judgeAround(game, state.evals, state.judged, i);
          state.analyzing.done = from + (to - from) * (++done / indices.length);
          render();
        }
      }));
    };
    try {
      const split = plan.length > 1 ? 0.7 : 1;
      await run([...Array(total).keys()], plan[0], 0, split);
      if (plan[1] && pool === workers) {
        const critical = new Set();
        state.judged.map((j, k) => ({ k, weight: isBad(j.kind) ? j.loss : ['brilliant', 'great'].includes(j.kind) ? 15 : 0 }))
          .filter((m) => m.weight).sort((a, b) => b.weight - a.weight).slice(0, CRITICAL_MOVES)
          .forEach(({ k }) => critical.add(k).add(k + 1));
        state.analyzing.note = 'Đang tính kỹ lại các nước quan trọng…';
        if (critical.size) await run([...critical].sort((a, b) => a - b), plan[1], split, 1);
      }
    } catch (e) {
      if (pool !== workers) return;
      stop();
      onError(e);
      return;
    }
    if (pool !== workers) return;
    stop();
    onDone(false);
  }

  return { start, stop, save: (accuracy) => saveReview(reviewKey(state.game, usingStockfish()), state.evals, accuracy, gameId(state.game.headers)) };
}
