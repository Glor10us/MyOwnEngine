// Trạng thái chung của giao diện. Các module nhận `state` và cùng đọc, ghi vào đây.
import { Position, START_FEN } from '../src/board.js';
import { moverOf } from '../src/review.js';

export const state = {
  view: 'page',        // 'page' (trang chọn) | 'board' (đấu, xem lại, học, giải đố) | 'editor' (xếp thế cờ)
  page: 'home',        // 'home' | 'play' | 'puzzle' | 'learn' | 'review' | 'profile'
  game: null,          // { headers, startFen, moves } như parsePgn trả về
  ply: 0,              // số nửa nước đã đi trong biến chính
  branch: [],          // nước đi thử, rẽ ra từ ply
  line: null,          // { fen, moves } biến của máy đang được xem trong nhánh
  free: false,         // bàn phân tích tự do: đi ở cuối ván thì nối dài biến chính
  evals: [],           // đánh giá từng thế của biến chính
  judged: [],          // phân loại từng nước
  analyzing: null,     // { done, note } khi đang phân tích cả ván
  report: null,        // bảng tổng kết, xem src/review.js
  missed: null,        // { chủ đề: số lần } những đòn người xem bỏ lỡ
  tab: 'report',       // khi xem lại: 'report' | 'moves'
  viewer: null,        // 'w' | 'b': bên của người dùng trong ván này
  faces: {},           // { w, b }: mặt của hai bên, nếu có
  play: null,          // ván đang đấu, xem play.js
  drill: null,         // bài đang luyện, xem drill.js
  lesson: null,        // bài đọc đang xem: { name, text, marks, arrows, … }
  flipped: false,
  selected: null,      // ô đang chọn
  premove: null,       // { from, to } đi trước khi tới lượt
  promo: null,         // { from, to } đang chờ chọn quân phong cấp
  hint: 0,             // 0: tắt, 1: nói quân nào, 2: hiện nước đi
  marks: new Set(),    // ô ("e4") và mũi tên ("e2e4") người dùng vẽ
};

// Những thứ gắn với một thế cờ, phải bỏ khi sang thế khác.
export const unselect = () => Object.assign(state, { selected: null, promo: null, premove: null, hint: 0 });

// Mở một ván mới lên bàn, xóa mọi thứ của ván cũ.
export function showGame(game, extra = {}) {
  unselect();
  Object.assign(state, {
    game, ply: 0, branch: [], line: null, free: false, evals: [], judged: [], report: null, missed: null, tab: 'moves',
    viewer: null, faces: {}, lesson: null, flipped: false, view: 'board', ...extra,
  });
}

export const startFen = () => state.game?.startFen ?? START_FEN;
export const moverAt = (k) => moverOf({ startFen: startFen() }, k);
export const currentUci = () => [...(state.game?.moves.slice(0, state.ply) ?? []).map((m) => m.uci), ...state.branch];
export function currentPosition() {
  const pos = new Position(startFen());
  for (const uci of currentUci()) pos.makeMove(pos.parseMove(uci));
  return pos;
}
