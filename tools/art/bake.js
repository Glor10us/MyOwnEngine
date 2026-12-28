#!/usr/bin/env node
// Dựng lại tranh 3D của trang web. Mọi hình đều tự viết bằng hàm khoảng cách (SDF) rồi dò tia trên card đồ họa, xem tracer.js.
// Chạy: node tools/art/bake.js [nhóm hoặc tên hình]…   Không ghi gì thì dựng tất cả, mất khoảng mười phút.
// Nhóm: people, beasts, owl, gear, pieces, hero, icons, share.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openBrowser } from './browser.js';
import { SCENES as PEOPLE } from './people.js';
import { SCENES as BEASTS } from './beasts.js';
import { SCENES as OWL } from './owl.js';
import { SCENES as GEAR } from './gear.js';
import { SCENES as PIECES } from './pieces.js';
import { HERO } from './hero.js';
import { SCENES as LOGO } from './logo.js';

const WEB = fileURLToPath(new URL('../../web/', import.meta.url));
const inArt = (name) => `art/${name}.webp`;
// size: cạnh dài của ảnh; spp: số tia mỗi điểm ảnh.
const GROUPS = {
  people: { scenes: PEOPLE, size: 288, spp: 420, quality: 0.88, path: inArt },
  beasts: { scenes: BEASTS, size: 288, spp: 420, quality: 0.88, path: inArt },
  owl: { scenes: OWL, size: 300, spp: 400, quality: 0.88, path: inArt },
  // "pawn" và "king" đã là tên hai hình đại diện.
  gear: { scenes: GEAR, size: 192, spp: 420, quality: 0.88, path: (name) => inArt(name === 'pawn' || name === 'king' ? `icon-${name}` : name) },
  pieces: { scenes: PIECES, size: 224, spp: 420, quality: 0.9, path: (name) => (name.startsWith('go-') ? `pieces/go/${name.slice(3)}.webp` : `pieces/nga/${name}.webp`) },
};

const save = (file, url) => {
  const data = Buffer.from(url.split(',')[1], 'base64');
  writeFileSync(WEB + file, data);
  console.log(file, `${(data.length / 1024).toFixed(1)} KB`);
};
const dataUrl = (file, type) => `data:${type};base64,${readFileSync(WEB + file).toString('base64')}`;

// ---------- Các hàm chạy trong trang ----------

/* eslint-disable no-undef */
const PAGE = {
  async loadImage(url) {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  },

  // Khử hạt: trung bình các mảng giống nhau (non-local means).
  async denoise(url, strength) {
    const image = await loadImage(url), canvas = document.createElement('canvas');
    canvas.width = image.width; canvas.height = image.height;
    const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true }), program = gl.createProgram();
    const shader = (kind, text) => { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(program, s); };
    shader(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }');
    shader(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float; uniform sampler2D t; out vec4 o;
      vec3 at(ivec2 q){ return texelFetch(t, clamp(q, ivec2(0), textureSize(t, 0) - 1), 0).rgb; }
      void main(){
        ivec2 s = textureSize(t, 0), q = ivec2(gl_FragCoord.x, float(s.y) - gl_FragCoord.y); vec3 sum = vec3(0); float total = 0.;
        for (int y = -6; y <= 6; y++) for (int x = -6; x <= 6; x++) {
          float d = 0.;
          for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec3 e = at(q + ivec2(i, j)) - at(q + ivec2(x + i, y + j)); d += dot(e, e); }
          float w = exp(-max(0., d / 75. - .000288) / ${strength ** 2}) * exp(-float(x * x + y * y) / 40.);
          sum += at(q + ivec2(x, y)) * w; total += w;
        }
        o = vec4(sum / total, 1);
      }`);
    gl.linkProgram(program); gl.useProgram(program);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return canvas.toDataURL('image/png');
  },

  async resize(url, width, type, quality) {
    const image = await loadImage(url), canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = Math.round(image.height * width / image.width);
    const c = canvas.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(type, quality);
  },

  // Biểu tượng ứng dụng: ô xanh, bóng bàn cờ mờ, quân mã ở giữa. full: kín cả ô, để hệ điều hành tự cắt góc.
  async appIcon(url, size, full) {
    const knight = await loadImage(url), big = 1024, pad = full ? 0 : 28, side = big - pad * 2, round = full ? 0 : 226;
    let canvas = document.createElement('canvas');
    canvas.width = canvas.height = big;
    const c = canvas.getContext('2d');
    c.beginPath(); c.roundRect(pad, pad, side, side, round); c.clip();
    const green = c.createLinearGradient(0, pad, 0, big);
    green.addColorStop(0, '#a6dd5f'); green.addColorStop(0.55, '#7cc043'); green.addColorStop(1, '#4f9128');
    c.fillStyle = green; c.fillRect(0, 0, big, big);
    c.save(); c.translate(big / 2, big / 2); c.rotate(-0.12); c.fillStyle = 'rgba(255,255,255,.13)';
    const cell = big / 3.1;
    for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) if ((i + j) % 2 === 0) c.fillRect(i * cell + cell / 2, j * cell + cell / 2, cell, cell);
    c.restore();
    const shine = c.createRadialGradient(big * 0.42, big * 0.3, 20, big * 0.42, big * 0.3, big * 0.75);
    shine.addColorStop(0, 'rgba(255,255,220,.38)'); shine.addColorStop(1, 'rgba(255,255,220,0)');
    c.fillStyle = shine; c.fillRect(0, 0, big, big);
    const m = big * (full ? 0.74 : 0.86);
    c.shadowColor = 'rgba(20,50,10,.5)'; c.shadowBlur = 46; c.shadowOffsetY = 26;
    c.drawImage(knight, (big - m) / 2 + big * 0.012, (big - m) / 2 + big * (full ? 0 : 0.012), m, m);
    c.shadowColor = 'transparent';
    if (!full) { c.lineWidth = 20; c.strokeStyle = 'rgba(255,255,255,.20)'; c.beginPath(); c.roundRect(pad + 10, pad + 10, side - 20, side - 20, round - 10); c.stroke(); }
    // Thu nhỏ dần từng nửa cho nét mịn.
    const shrink = (from, to) => { const next = document.createElement('canvas'); next.width = next.height = to; const n = next.getContext('2d'); n.imageSmoothingQuality = 'high'; n.drawImage(from, 0, 0, to, to); return next; };
    while (canvas.width / 2 >= size) canvas = shrink(canvas, canvas.width / 2);
    return shrink(canvas, size).toDataURL('image/png');
  },

  // Ảnh hiện ra khi gửi link trang web qua mạng xã hội.
  async shareCard(hero, icon, fonts) {
    for (const [url, range] of fonts) document.fonts.add(await new FontFace('Nunito', `url(${url})`, { weight: '200 1000', unicodeRange: range }).load());
    const [scene, logo] = [await loadImage(hero), await loadImage(icon)], canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 630;
    const c = canvas.getContext('2d'), wide = 630 * scene.width / scene.height;
    c.imageSmoothingQuality = 'high';
    c.drawImage(scene, 1310 - wide, 0, wide, 630); // cắt bớt mép phải để chữ không đè lên quân mã
    const dark = c.createLinearGradient(0, 0, 900, 0);
    dark.addColorStop(0, 'rgba(6,28,37,.97)'); dark.addColorStop(0.5, 'rgba(6,28,37,.86)'); dark.addColorStop(1, 'rgba(6,28,37,0)');
    c.fillStyle = dark; c.fillRect(0, 0, 900, 630);
    c.drawImage(logo, 64, 118, 132, 132);
    c.fillStyle = '#fff'; c.font = '900 76px Nunito'; c.fillText('MyOwnEngine', 64, 344);
    c.fillStyle = '#d6e6e2'; c.font = '700 33px Nunito';
    ['Chơi cờ, giải câu đố, học khai cuộc', 'và phân tích ván. Miễn phí.'].forEach((line, i) => c.fillText(line, 66, 402 + i * 45));
    return canvas.toDataURL('image/jpeg', 0.88);
  },
};
/* eslint-enable no-undef */

// ---------- Chạy ----------

const wanted = process.argv.slice(2), wants = (group, name = group) => !wanted.length || wanted.includes(group) || wanted.includes(name);
const browser = await openBrowser(), call = (name, ...args) => browser.run(`${name}(...${JSON.stringify(args)})`);
try {
  await browser.run(`${readFileSync(new URL('tracer.js', import.meta.url), 'utf8')};1`);
  for (const [name, f] of Object.entries(PAGE)) await browser.run(`window.${name} = ({ ${f} }).${name}; 1`);
  const render = async (scene, size, spp, type = 'image/png', quality = 1) => {
    const k = size / Math.max(...(scene.size ?? [256, 256]));
    const { url } = await call('renderArt', { ...scene, size: (scene.size ?? [256, 256]).map((v) => Math.round(v * k)), ...(scene.outline && { outline: [scene.outline[0], scene.outline[1] * k, scene.outline[2]] }), spp, type, quality });
    return url;
  };

  for (const [group, { scenes, size, spp, quality, path }] of Object.entries(GROUPS)) {
    for (const [name, scene] of Object.entries(scenes)) if (wants(group, name)) save(path(name), await render(scene, size, spp, 'image/webp', quality));
  }
  if (wants('hero')) {
    const raw = await render({ ...HERO, bloom: [0.85, 10.5, 0.55] }, 2100, 520);
    save('art/hero.webp', await call('resize', await call('denoise', raw, 0.035), 1960, 'image/webp', 0.86));
  }
  if (wants('icons')) {
    const knight = await render(LOGO.logo, 900, 100);
    for (const [size, full] of [[64, false], [180, true], [192, false], [512, true]]) save(`icons/icon-${size}.png`, await call('appIcon', knight, size, full));
  }
  if (wants('share')) {
    const fonts = [['nunito-vietnamese', 'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB'], ['nunito-latin', 'U+0000-00FF']];
    save('icons/share.jpg', await call('shareCard', dataUrl('art/hero.webp', 'image/webp'), dataUrl('icons/icon-192.png', 'image/png'), fonts.map(([f, range]) => [dataUrl(`fonts/${f}.woff2`, 'font/woff2'), range])));
  }
} finally {
  await browser.close();
}
