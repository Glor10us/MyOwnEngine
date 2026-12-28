// Tùy chọn của người dùng, lưu trong trình duyệt.
const KEY = 'prefs';
const DEFAULTS = {
  name: 'Bạn', face: '😎',
  board: 'green', pieces: 'tcns', coords: true, dots: true, autoQueen: false,
  sound: true, volume: 0.8,
  coach: true, tactics: true, chat: true, autoFlip: false,
  engine: 'stockfish', speed: 'smart', bestArrow: true, lines: true,
};

let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* dữ liệu hỏng thì dùng mặc định */ }
export const prefs = { ...DEFAULTS, ...saved };

const listeners = new Set();
export const onPref = (listener) => listeners.add(listener);
export function setPref(key, value) {
  prefs[key] = value;
  localStorage.setItem(KEY, JSON.stringify(prefs));
  for (const listener of listeners) listener(key, value);
}

export const BOARDS = [['green', 'Xanh lá'], ['blue', 'Xanh dương'], ['brown', 'Nâu gỗ'], ['walnut', 'Óc chó'], ['purple', 'Tím'], ['rose', 'Hồng'], ['gray', 'Xám'], ['sea', 'Biển']];
export const FACES = ['😎', '🙂', '🤓', '🦁', '🐻', '🐧', '🐱', '🐶', '🦄', '🐸', '🐨', '👑', '🔥', '⚡', '🌸', '🎯'];
