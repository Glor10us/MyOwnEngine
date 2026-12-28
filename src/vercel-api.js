// Dùng chung cho các Vercel function trong api/: gọi Chess.com và trả JSON.
import { gzipSync } from 'node:zlib';
import { ChessComError } from './chesscom.js';

export const endpoint = (task) => async (req, res) => {
  const send = (status, data) => {
    // Một tháng có thể có cả nghìn ván; Vercel giới hạn 4,5 MB mỗi lần trả nên phải nén.
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Encoding': 'gzip', 'Cache-Control': 'no-store' });
    res.end(gzipSync(JSON.stringify(data)));
  };
  try {
    send(200, await task(new URL(req.url, 'http://localhost').searchParams));
  } catch (e) {
    if (!(e instanceof ChessComError)) console.error(e);
    send(e.status || 500, { error: e instanceof ChessComError ? e.message : 'Lỗi máy chủ' });
  }
};
