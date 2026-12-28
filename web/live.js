// Hai việc chạy nền quanh thế đang xem: đánh giá nó khi phân tích, và chấm từng nước trong lúc đấu cho huấn luyện viên.
import { judgeAround } from '../src/review.js';
import { createEngine } from './engines.js';
import { prefs } from './prefs.js';

const PREVIEW_MS = 300;                                // điểm sơ bộ, hiện ngay
const FULL_MS = { fast: 1000, smart: 3000, deep: 8000 };
const DEEPER_MS = 20000;
const COACH_MS = 250;

// onJudged(i, result): vừa chấm xong thế thứ i của ván đang đấu; trả về true nếu ván đã kết thúc vì thế.
export function createLive({ state, render, play, onError, onJudged }) {
  const cache = new Map();
  let worker = null, watching = null; // khóa của thế mà worker đang hoặc đã tính
  let coach = null;

  function stop() {
    worker?.terminate();
    worker = watching = null;
  }

  // Tính thế `key` theo từng lượt thời gian, mỗi lượt xong thì vẽ lại.
  async function evaluate(request, key, steps, deep) {
    stop();
    watching = key;
    const mine = worker = createEngine(true);
    try {
      for (const movetime of steps) {
        const result = await mine.evaluate({ ...request, movetime, multipv: prefs.lines ? 3 : 1 });
        if (worker !== mine || !result) return;
        if (cache.size > 400) cache.clear();
        const last = movetime === steps.at(-1) || !result.best;
        cache.set(key, { ...result, deep, partial: !last });
        if (last) stop();
        render();
        if (last) return;
      }
    } catch (e) {
      if (worker !== mine) return;
      worker = null; // giữ `watching` để không thử lại mãi một thế đang lỗi
      onError(e);
    }
  }

  // Đang đấu: chấm lần lượt vài thế gần nhất, trong lúc hai bên nghĩ.
  async function coachLoop() {
    if (coach || !play.active() || state.play.remote || !prefs.coach) return;
    const { game } = state;
    const missing = () => {
      const n = game.moves.length;
      for (let i = Math.max(0, n - 3); i <= n; i++) if (!state.evals[i]) return i;
      return -1;
    };
    if (missing() < 0) return;
    const job = coach = createEngine(true);
    try {
      while (state.game === game && play.active()) {
        const i = missing();
        if (i < 0) break;
        const moves = game.moves.slice(0, i).map((m) => m.uci);
        const result = await job.evaluate({ fen: game.startFen, moves, movetime: COACH_MS, multipv: 2 });
        // Người chơi có thể đã đi lại hoặc bỏ ván trong lúc chờ.
        if (state.game !== game || !result) break;
        if (moves.some((u, k) => game.moves[k]?.uci !== u)) continue;
        state.evals[i] = result;
        judgeAround(game, state.evals, state.judged, i);
        if (!onJudged(i, result)) render();
      }
    } catch { /* huấn luyện viên lỗi thì ván đấu vẫn tiếp tục */ } finally {
      job.terminate();
      if (coach === job) coach = null;
    }
  }

  return {
    stop, coachLoop,
    get: (key) => cache.get(key),
    busy: (key) => !!worker && watching === key,
    clear() { stop(); cache.clear(); },
    // Đánh giá thế đang xem, nếu chưa tính.
    watch(request, key) { if (watching !== key) evaluate(request, key, [PREVIEW_MS, FULL_MS[prefs.speed]], false); },
    deeper: (request, key) => evaluate(request, key, [DEEPER_MS], true),
  };
}
