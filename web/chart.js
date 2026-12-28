// Biểu đồ đường một dãy số (điểm theo từng ván). Rê chuột hoặc chạm để xem từng mốc.
import { el, svg } from './ui.js';

const HEIGHT = 150, PAD = { left: 40, right: 46, top: 14, bottom: 10 };

export function lineChart(values, name) {
  const box = el('div', { className: 'chart', role: 'img', ariaLabel: `${name}: từ ${values[0]} tới ${values.at(-1)}, cao nhất ${Math.max(...values)}` });
  const tip = el('div', { className: 'chart-tip', hidden: true });

  function draw() {
    const width = box.clientWidth;
    if (!width) return;
    const lo = Math.min(...values), hi = Math.max(...values), step = [10, 25, 50, 100, 200, 500, 1000].find((s) => (hi - lo) / s <= 3) ?? 1000;
    const from = Math.floor(lo / step) * step, to = Math.max(from + step, Math.ceil(hi / step) * step);
    const x = (i) => PAD.left + (i / (values.length - 1)) * (width - PAD.left - PAD.right);
    const y = (v) => HEIGHT - PAD.bottom - ((v - from) / (to - from)) * (HEIGHT - PAD.top - PAD.bottom);
    const text = (at, v, cls, anchor) => svg('text', { x: at, y: y(v) + 4, class: cls, 'text-anchor': anchor }, String(v));
    const grid = [];
    for (let v = from; v <= to; v += step) grid.push(svg('line', { x1: PAD.left, x2: width - PAD.right, y1: y(v), y2: y(v), class: 'grid' }), text(PAD.left - 8, v, 'axis', 'end'));
    const hair = svg('line', { y1: PAD.top, y2: HEIGHT - PAD.bottom, class: 'hair', visibility: 'hidden' }), dot = svg('circle', { r: 5, class: 'dot', cx: x(values.length - 1), cy: y(values.at(-1)) });
    const chart = svg('svg', { width, height: HEIGHT }, ...grid, hair,
      svg('polyline', { points: values.map((v, i) => `${x(i)},${y(v)}`).join(' '), class: 'line' }), dot, text(width - PAD.right + 10, values.at(-1), 'last', 'start'));
    chart.onpointermove = (e) => {
      const at = e.clientX - box.getBoundingClientRect().left;
      const i = Math.max(0, Math.min(values.length - 1, Math.round(((at - PAD.left) / (width - PAD.left - PAD.right)) * (values.length - 1))));
      hair.setAttribute('x1', x(i));
      hair.setAttribute('x2', x(i));
      hair.setAttribute('visibility', 'visible');
      dot.setAttribute('cx', x(i));
      dot.setAttribute('cy', y(values[i]));
      const change = i ? values[i] - values[i - 1] : 0, back = values.length - 1 - i;
      tip.textContent = `${values[i]}${i ? ` (${change >= 0 ? '+' : ''}${change})` : ''} · ${back ? `${back} lượt trước` : 'mới nhất'}`;
      tip.hidden = false;
      tip.style.left = `${Math.max(60, Math.min(width - 60, x(i)))}px`;
    };
    chart.onpointerleave = draw;
    tip.hidden = true;
    box.replaceChildren(chart, tip);
  }
  new ResizeObserver(draw).observe(box);
  return box;
}
