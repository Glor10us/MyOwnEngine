// Hàm đánh giá: vật chất + bảng giá trị ô (Michniewski) + cấu trúc tốt, cột mở, độ linh hoạt và an toàn vua,
// nội suy giữa trung cuộc và tàn cuộc.
import { WHITE } from './board.js';

const PST = {
  1: [
    0, 0, 0, 0, 0, 0, 0, 0,
    50, 50, 50, 50, 50, 50, 50, 50,
    10, 10, 20, 30, 30, 20, 10, 10,
    5, 5, 10, 25, 25, 10, 5, 5,
    0, 0, 0, 20, 20, 0, 0, 0,
    5, -5, -10, 0, 0, -10, -5, 5,
    5, 10, 10, -20, -20, 10, 10, 5,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  2: [
    -50, -40, -30, -30, -30, -30, -40, -50,
    -40, -20, 0, 0, 0, 0, -20, -40,
    -30, 0, 10, 15, 15, 10, 0, -30,
    -30, 5, 15, 20, 20, 15, 5, -30,
    -30, 0, 15, 20, 20, 15, 0, -30,
    -30, 5, 10, 15, 15, 10, 5, -30,
    -40, -20, 0, 5, 5, 0, -20, -40,
    -50, -40, -30, -30, -30, -30, -40, -50,
  ],
  3: [
    -20, -10, -10, -10, -10, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 10, 10, 5, 0, -10,
    -10, 5, 5, 10, 10, 5, 5, -10,
    -10, 0, 10, 10, 10, 10, 0, -10,
    -10, 10, 10, 10, 10, 10, 10, -10,
    -10, 5, 0, 0, 0, 0, 5, -10,
    -20, -10, -10, -10, -10, -10, -10, -20,
  ],
  4: [
    0, 0, 0, 0, 0, 0, 0, 0,
    5, 10, 10, 10, 10, 10, 10, 5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    -5, 0, 0, 0, 0, 0, 0, -5,
    0, 0, 0, 5, 5, 0, 0, 0,
  ],
  5: [
    -20, -10, -10, -5, -5, -10, -10, -20,
    -10, 0, 0, 0, 0, 0, 0, -10,
    -10, 0, 5, 5, 5, 5, 0, -10,
    -5, 0, 5, 5, 5, 5, 0, -5,
    0, 0, 5, 5, 5, 5, 0, -5,
    -10, 5, 5, 5, 5, 5, 0, -10,
    -10, 0, 5, 0, 0, 0, 0, -10,
    -20, -10, -10, -5, -5, -10, -10, -20,
  ],
};
const KING_MG = [
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -30, -40, -40, -50, -50, -40, -40, -30,
  -20, -30, -30, -40, -40, -30, -30, -20,
  -10, -20, -20, -20, -20, -20, -20, -10,
  20, 20, 0, 0, 0, 0, 20, 20,
  20, 30, 10, 0, 0, 10, 30, 20,
];
const KING_EG = [
  -50, -40, -30, -20, -20, -30, -40, -50,
  -30, -20, -10, 0, 0, -10, -20, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 30, 40, 40, 30, -10, -30,
  -30, -10, 20, 30, 30, 20, -10, -30,
  -30, -30, 0, 0, 0, 0, -30, -30,
  -50, -30, -30, -30, -30, -30, -30, -50,
];

export const VALUE = [0, 100, 320, 330, 500, 900, 0];
const PHASE = [0, 0, 1, 1, 2, 4, 0];

const MG = [], EG = [];
for (let t = 1; t <= 6; t++) {
  MG[t] = new Int16Array(64);
  EG[t] = new Int16Array(64);
  for (let i = 0; i < 64; i++) {
    MG[t][i] = VALUE[t] + (t === 6 ? KING_MG[i] : PST[t][i]);
    EG[t][i] = VALUE[t] + (t === 6 ? KING_EG[i] : PST[t][i]);
  }
}

// Thưởng tốt thông theo số hàng đã tiến (0..7).
const PASSED_MG = [0, 0, 5, 10, 20, 40, 70, 0];
const PASSED_EG = [0, 10, 15, 30, 55, 95, 150, 0];
// Độ linh hoạt: (số ô đi được - mốc) * hệ số, theo loại quân.
const MOB_BASE = [0, 0, 4, 6, 7, 13, 0];
const MOB_MG = [0, 0, 4, 4, 2, 1, 0];
const MOB_EG = [0, 0, 4, 4, 4, 2, 0];
const ATTACK_UNITS = [0, 0, 2, 2, 3, 5, 0]; // sức ép của mỗi quân lên ô quanh vua đối phương

const STEPS = [
  null, null,
  [14, 18, 31, 33, -14, -18, -31, -33],
  [15, 17, -15, -17],
  [1, -1, 16, -16],
  [15, 17, -15, -17, 1, -1, 16, -16],
];

// Bộ nhớ dùng lại giữa các lần gọi. Cột f nằm ở chỉ số f + 1 để không phải kiểm tra biên.
const count = [new Int8Array(10), new Int8Array(10)]; // số tốt trên cột
const rear = [new Int8Array(10), new Int8Array(10)];  // hàng của tốt lùi sau nhất, tính từ phía bên đó
const pieces = new Int32Array(64);
const mgSide = new Int32Array(2), egSide = new Int32Array(2);
const bishops = new Int32Array(2), units = new Int32Array(2), attackers = new Int32Array(2);

function pawnTerms(s, c) {
  const f = (s & 7) + 1;
  const adv = c === 0 ? s >> 4 : 7 - (s >> 4);
  const mine = count[c], theirs = c ^ 1;
  if (mine[f] > 1) { mgSide[c] -= 6; egSide[c] -= 12; }
  if (!mine[f - 1] && !mine[f + 1]) { mgSide[c] -= 12; egSide[c] -= 14; }
  // Tốt đối phương chặn đường khi nó còn đứng phía trước, tức là đã tiến ít hơn 7 - adv hàng.
  const limit = 7 - adv;
  const enemy = rear[theirs];
  if (enemy[f - 1] >= limit && enemy[f] >= limit && enemy[f + 1] >= limit) {
    mgSide[c] += PASSED_MG[adv];
    egSide[c] += PASSED_EG[adv];
  }
}

function mobility(sq, s, t, c, enemyKing) {
  const steps = STEPS[t];
  let squares = 0, hits = 0;
  for (let i = 0; i < steps.length; i++) {
    const d = steps[i];
    for (let to = s + d; !(to & 0x88); to += d) {
      const target = sq[to];
      const df = (to & 7) - (enemyKing & 7), dr = (to >> 4) - (enemyKing >> 4);
      if (df >= -1 && df <= 1 && dr >= -1 && dr <= 1) hits++;
      if (!target) squares++;
      else {
        if ((target >> 3) !== c) squares++;
        break;
      }
      if (t === 2) break;
    }
  }
  const extra = squares - MOB_BASE[t];
  mgSide[c] += extra * MOB_MG[t];
  egSide[c] += extra * MOB_EG[t];
  if (hits) { attackers[c]++; units[c] += ATTACK_UNITS[t] + hits; }
}

// Hàng tốt che trước vua, chỉ tính ở trung cuộc.
function shield(sq, king, c) {
  const pawn = 1 | (c << 3), up = c === 0 ? 16 : -16;
  const home = c === 0 ? king >> 4 : 7 - (king >> 4);
  if (home > 1) return;
  for (let d = -1; d <= 1; d++) {
    const one = king + up + d;
    if (one & 0x88) continue;
    if (sq[one] === pawn) mgSide[c] += 10;
    else if (sq[one + up] === pawn) mgSide[c] += 4;
    else mgSide[c] -= count[c][(one & 7) + 1] ? 4 : 14;
  }
}

// Điểm theo góc nhìn của bên đang đi (centipawn).
export function evaluate(pos) {
  const sq = pos.sq;
  let phase = 0, minors = 0, heavy = 0, n = 0;
  for (let c = 0; c < 2; c++) {
    mgSide[c] = egSide[c] = bishops[c] = units[c] = attackers[c] = 0;
    count[c].fill(0);
    rear[c].fill(9);
  }
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const p = sq[s];
    if (!p) continue;
    const t = p & 7, c = p >> 3;
    const idx = c === 0 ? ((7 - (s >> 4)) << 3) | (s & 7) : ((s >> 4) << 3) | (s & 7);
    mgSide[c] += MG[t][idx];
    egSide[c] += EG[t][idx];
    phase += PHASE[t];
    if (t === 2 || t === 3) minors++;
    else if (t !== 6) heavy++;
    if (t === 3) bishops[c]++;
    if (t === 1) {
      const f = (s & 7) + 1, adv = c === 0 ? s >> 4 : 7 - (s >> 4);
      count[c][f]++;
      if (adv < rear[c][f]) rear[c][f] = adv;
    }
    if (t !== 6) pieces[n++] = s;
  }
  if (heavy === 0 && minors <= 1) return 0; // thiếu quân chiếu hết

  for (let i = 0; i < n; i++) {
    const s = pieces[i], p = sq[s], t = p & 7, c = p >> 3;
    if (t === 1) { pawnTerms(s, c); continue; }
    mobility(sq, s, t, c, pos.kingSq[c ^ 1]);
    if (t === 4 && !count[c][(s & 7) + 1]) {
      const open = !count[c ^ 1][(s & 7) + 1];
      mgSide[c] += open ? 22 : 10;
      egSide[c] += open ? 10 : 6;
    }
  }
  for (let c = 0; c < 2; c++) {
    shield(sq, pos.kingSq[c], c);
    if (attackers[c] > 1) mgSide[c] += Math.min(250, (units[c] * units[c]) >> 2);
    if (bishops[c] >= 2) { mgSide[c] += 30; egSide[c] += 40; }
  }
  if (phase > 24) phase = 24;
  const mg = mgSide[0] - mgSide[1], eg = egSide[0] - egSide[1];
  const score = ((mg * phase + eg * (24 - phase)) / 24) | 0;
  return (pos.side === WHITE ? score : -score) + 10;
}
