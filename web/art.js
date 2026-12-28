// Hình minh họa 3D tự dựng (mô hình và cách kết xuất ở tools/art): biểu tượng, chân dung, cú huấn luyện viên.

const picture = (src, className) => Object.assign(new Image(), { src, className, alt: '', draggable: false, decoding: 'sync' });
export const art = (name, className = '') => picture(`web/art/${name}.webp`, `art ${className}`);

// Nét mặt của cú: 'calm' | 'happy' | 'wow' | 'worry' | 'think'.
export const owl = (mood = 'calm', className = '') => art(`owl-${mood}`, `owl ${className}`);
const MOODS = {
  brilliant: 'wow', great: 'wow', book: 'happy', best: 'happy', excellent: 'happy', good: 'happy', forced: 'calm',
  inaccuracy: 'think', mistake: 'worry', miss: 'worry', blunder: 'worry',
};
export const moodOf = (kind) => MOODS[kind] ?? 'calm';

// ---------- Chân dung ----------
// Mã → màu nền. Mã không quá 8 ký tự vì được gửi cho bạn chơi qua mạng.
export const AVATARS = {
  pawn: '#ffd05e', king: '#8fb0ee', lion: '#7fcf98', bear: '#f8cd85', panda: '#b4de86', cat: '#8ccaf4', dog: '#9bdcc6', fox: '#a9dcf0',
  frog: '#ffe08a', koala: '#f7b9a6', penguin: '#f9d58f', rabbit: '#f8b4c6', chick: '#92d8ee', unicorn: '#b9a4f4', buffalo: '#b5dd86', pig: '#a2dfcd',
};
const FACES = {
  ...AVATARS, same: '#b7c9c6',
  l1: '#7fcbf2', l1b: '#8fca88', l2: '#ffd888', l2a: '#8fdcc0', l2b: '#83d2cf', l2c: '#f8bd72', l3: '#83b8f2', l4: '#f1dfb6',
  l4b: '#74c9b6', l5: '#d8b5ee', l5b: '#f4c78e', l6: '#58a274', l6b: '#ab90e4', l7: '#f3805f', l8: '#ffd36a',
};
// Các bản trước dùng emoji làm mặt; dữ liệu cũ và bạn chơi bản cũ vẫn gửi chúng.
const EMOJI = {
  '😎': 'pawn', '🙂': 'bear', '🤓': 'panda', '🦁': 'lion', '🐻': 'bear', '🐧': 'penguin', '🐱': 'cat', '🐶': 'dog', '🦄': 'unicorn', '🐸': 'frog', '🐨': 'koala', '👑': 'king',
  '🔥': 'fox', '⚡': 'chick', '🌸': 'rabbit', '🎯': 'buffalo', '👥': 'same',
  '🐣': 'l1', '🐌': 'l1b', '🐢': 'l2', '🐹': 'l2a', '🐰': 'l2b', '🦊': 'l3', '🐼': 'l4', '🦌': 'l4b', '🦉': 'l5', '🦅': 'l5b', '🐯': 'l6', '🐆': 'l6b', '🐉': 'l7', '🤖': 'l8',
};
export const faceId = (face) => (Object.hasOwn(FACES, face) ? face : EMOJI[face] ?? 'pawn');

export function faceBox(face, className = '') {
  const id = faceId(face), box = document.createElement('div');
  box.className = `face-box ${className}`;
  box.style.setProperty('--face', FACES[id]);
  box.ariaHidden = 'true';
  box.append(picture(`web/art/${id}.webp`, id === 'same' ? 'small' : ''));
  return box;
}
export const faceColor = (face) => FACES[faceId(face)];

// Nạp sẵn để lúc cần thì hiện ngay, không chớp.
const kept = [];
export function preload(sources) {
  for (const src of sources) kept.push(Object.assign(new Image(), { src }));
}
