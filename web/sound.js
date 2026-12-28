// Âm thanh tổng hợp bằng Web Audio, không cần tệp âm thanh.
let ctx = null;
let enabled = localStorage.getItem('sound') !== 'off';

export const soundEnabled = () => enabled;
export function setSound(on) {
  enabled = on;
  localStorage.setItem('sound', on ? 'on' : 'off');
}

// Tiếng gõ gỗ: nhiễu lọc dải ngắn cộng một nốt trầm tắt nhanh.
function knock(at, freq, volume) {
  const length = 0.06;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  const noise = new AudioBufferSourceNode(ctx, { buffer });
  const filter = new BiquadFilterNode(ctx, { type: 'bandpass', frequency: freq * 5, Q: 1.2 });
  noise.connect(filter).connect(new GainNode(ctx, { gain: volume })).connect(ctx.destination);
  noise.start(at);
  tone(at, freq, 0.07, volume * 0.7);
}

function tone(at, frequency, length, volume) {
  const gain = new GainNode(ctx, { gain: 0 });
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  const osc = new OscillatorNode(ctx, { frequency });
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
}

const SOUNDS = {
  move: (t) => knock(t, 220, 0.5),
  capture: (t) => { knock(t, 330, 0.7); knock(t + 0.035, 180, 0.5); },
  castle: (t) => { knock(t, 220, 0.5); knock(t + 0.11, 240, 0.5); },
  check: (t) => { knock(t, 260, 0.5); tone(t + 0.02, 880, 0.18, 0.12); },
  promote: (t) => { knock(t, 220, 0.5); tone(t + 0.04, 660, 0.14, 0.12); tone(t + 0.13, 990, 0.2, 0.12); },
  correct: (t) => { tone(t, 660, 0.12, 0.1); tone(t + 0.09, 880, 0.22, 0.1); },
  wrong: (t) => { tone(t, 220, 0.16, 0.16); tone(t + 0.11, 175, 0.25, 0.16); },
  start: (t) => { tone(t, 392, 0.18, 0.12); tone(t + 0.12, 523, 0.25, 0.12); },
  end: (t) => { tone(t, 523, 0.25, 0.14); tone(t + 0.16, 392, 0.25, 0.14); tone(t + 0.32, 523, 0.5, 0.14); },
};

export function playSound(name) {
  if (!enabled) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    SOUNDS[name](ctx.currentTime + 0.005);
  } catch { /* trình duyệt không cho phát tiếng thì bỏ qua */ }
}

export function moveSound(san) {
  if (/[+#]$/.test(san)) playSound('check');
  else if (san.includes('=')) playSound('promote');
  else if (san.includes('x')) playSound('capture');
  else playSound(san.startsWith('O-O') ? 'castle' : 'move');
}
