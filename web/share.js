// Chia sẻ ván: link chứa cả ván (nén trong phần sau dấu #, không gửi lên máy chủ nào), PGN, FEN và ảnh thế cờ.
import { Position } from '../src/board.js';
import { toPgn } from '../src/pgn.js';
import { HOSTED } from './engines.js';
import { squareOf } from './board-view.js';
import { LETTERS, button, copyText, el, miniBoard, openDialog, pieceSrc, toast } from './ui.js';

// Bản chạy trên máy cá nhân thì link phải trỏ tới bản đăng web, người nhận mới mở được.
const SITE = HOSTED ? location.origin + location.pathname : 'https://my-own-engine-jp6e.vercel.app/';
export const siteLink = (hash) => SITE + hash;

const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

export async function packText(text) {
  const bytes = await pipe(new TextEncoder().encode(text), new CompressionStream('deflate-raw'));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}
export async function unpackText(code) {
  const bytes = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
  return new TextDecoder().decode(await pipe(bytes, new DecompressionStream('deflate-raw')));
}

export function download(name, blob) {
  const link = el('a', { href: URL.createObjectURL(blob), download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

async function pieceImage(name) {
  const img = new Image(), src = pieceSrc(name);
  if (src.endsWith('.svg')) {
    let text = await (await fetch(src)).text();
    if (!/<svg[^>]*\swidth=/.test(text)) text = text.replace('<svg', '<svg width="200" height="200"'); // Firefox cần kích thước rõ ràng
    img.src = URL.createObjectURL(new Blob([text], { type: 'image/svg+xml' }));
  } else img.src = src;
  await img.decode();
  return img;
}

// Ảnh PNG của một thế cờ, theo màu bàn đang chọn.
async function boardImage({ fen, flipped, lastMove }) {
  const cell = 120, canvas = el('canvas', { width: cell * 8, height: cell * 8 }), ctx = canvas.getContext('2d');
  const color = (name) => getComputedStyle(document.body).getPropertyValue(name);
  const { sq } = new Position(fen), marked = lastMove ? [squareOf(lastMove.slice(0, 2)), squareOf(lastMove.slice(2, 4))] : [], images = {};
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const f = flipped ? 7 - x : x, r = flipped ? y : 7 - y, at = r * 16 + f, p = sq[at], light = (f + r) % 2;
      const paint = (fill) => { ctx.fillStyle = fill; ctx.fillRect(x * cell, y * cell, cell, cell); };
      paint(color(light ? '--light' : '--dark'));
      if (marked.includes(at)) paint(color('--last'));
      ctx.fillStyle = color(light ? '--dark' : '--light');
      ctx.font = `800 ${cell / 6}px Nunito, system-ui, sans-serif`;
      if (x === 0) ctx.fillText(r + 1, x * cell + 5, y * cell + cell / 6 + 2);
      if (y === 7) ctx.fillText('abcdefgh'[f], (x + 1) * cell - cell / 7, (y + 1) * cell - 7);
      if (p) {
        const name = (p >> 3 ? 'b' : 'w') + LETTERS[p & 7];
        ctx.drawImage(images[name] ??= await pieceImage(name), x * cell, y * cell, cell, cell);
      }
    }
  }
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

const fileName = ({ headers }, end) => `${[headers.White, headers.Black].filter(Boolean).join('-') || 'the-co'}${end}`.replace(/[\\/:*?"<>|\s]+/g, '_');

// game: ván đang mở. fen, lastMove, flipped: thế đang xem.
export function shareDialog({ game, fen, lastMove, flipped }) {
  const hasMoves = game?.moves.length > 0, pgn = hasMoves ? toPgn(game) : '';
  const guard = (action) => () => action().catch(() => toast('Trình duyệt này chưa hỗ trợ.', true));
  // Nén sẵn từ lúc mở hộp thoại: có trình duyệt chỉ cho chép ngay trong cú bấm.
  const link = (async () => siteLink(hasMoves ? `#g=${await packText(pgn)}` : `#fen=${encodeURIComponent(fen)}`))();
  link.catch(() => {});
  return openDialog(hasMoves ? 'Chia sẻ ván' : 'Chia sẻ thế cờ', () => el('div', { className: 'stack' },
    miniBoard(fen, flipped),
    button('Chép link', guard(async () => copyText(await link, 'Đã chép link. Ai mở cũng xem và phân tích được.')), 'primary big', 'link'),
    navigator.share && button('Gửi qua ứng dụng khác…', guard(async () => { const url = await link; await navigator.share({ title: 'Ván cờ', url }).catch(() => {}); }), '', 'send'),
    el('div', { className: 'choices' },
      hasMoves && button('Chép PGN', () => copyText(pgn, 'Đã chép PGN.'), '', 'copy'), hasMoves && button('Tải PGN', () => download(fileName(game, '.pgn'), new Blob([pgn], { type: 'application/x-chess-pgn' })), '', 'download'),
      button('Chép FEN', () => copyText(fen, 'Đã chép FEN của thế đang xem.'), '', 'copy'),
      button('Tải ảnh', guard(async () => download(fileName(game ?? { headers: {} }, '.png'), await boardImage({ fen, flipped, lastMove }))), '', 'download')),
    el('p', { className: 'muted', textContent: 'Link chứa sẵn cả ván, không lưu trên máy chủ nào.' })), 'narrow share');
}
