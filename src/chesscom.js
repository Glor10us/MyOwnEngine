// Lấy ván đấu từ API công khai của Chess.com (https://api.chess.com/pub).
const PUB = 'https://api.chess.com/pub';

export class ChessComError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

async function getJson(url) {
  let res;
  try {
    res = await fetch(url, {
      headers: { 'User-Agent': 'tcns-chess-analyzer/1.0', Accept: 'application/json' },
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new ChessComError('Không kết nối được tới Chess.com');
  }
  if (res.status === 404 || res.status === 410) throw new ChessComError('Chess.com không tìm thấy dữ liệu này', 404);
  if (res.status === 429) throw new ChessComError('Chess.com đang giới hạn tần suất, thử lại sau ít phút', 429);
  if (!res.ok) throw new ChessComError(`Chess.com trả lỗi ${res.status}`);
  return res.json();
}

function checkUser(username) {
  const user = String(username || '').trim().toLowerCase();
  if (!/^[a-z0-9_-]{2,30}$/.test(user)) throw new ChessComError('Tên tài khoản không hợp lệ', 400);
  return user;
}

// Các tháng có ván đấu, mới nhất trước: ["2026/12", "2026/11", ...].
export async function listMonths(username) {
  const data = await getJson(`${PUB}/player/${checkUser(username)}/games/archives`);
  return (data.archives || []).map((u) => u.split('/').slice(-2).join('/')).reverse();
}

const summarize = (g) => ({
  url: g.url,
  pgn: g.pgn,
  endTime: g.end_time,
  timeClass: g.time_class,
  timeControl: g.time_control,
  white: { username: g.white.username, rating: g.white.rating, result: g.white.result },
  black: { username: g.black.username, rating: g.black.rating, result: g.black.result },
});

// Ván cờ chuẩn trong một tháng, mới nhất trước.
export async function listGames(username, month) {
  if (!/^\d{4}\/(0[1-9]|1[0-2])$/.test(month)) throw new ChessComError('Tháng không hợp lệ', 400);
  const data = await getJson(`${PUB}/player/${checkUser(username)}/games/${month}`);
  return (data.games || []).filter((g) => g.rules === 'chess' && g.pgn).map(summarize).reverse();
}

export function parseGameUrl(input) {
  const m = String(input || '').trim().match(
    /^(?:https?:\/\/)?(?:www\.)?chess\.com\/(?:[a-z]{2}(?:-[A-Z]{2})?\/)?(?:analysis\/)?(?:(?:game\/)?(live|daily)\/(?:game\/)?|game\/)(\d+)/,
  );
  return m ? { type: m[1] || null, id: m[2] } : null;
}

const nextMonth = (month) => {
  const [y, m] = month.split('/').map(Number);
  return m === 12 ? `${y + 1}/01` : `${y}/${String(m + 1).padStart(2, '0')}`;
};

// Chess.com không có API công khai tra ván theo link. Ta hỏi endpoint nội bộ để biết người chơi và ngày,
// rồi lấy PGN từ kho lưu trữ công khai của người chơi đó.
export async function findGameByUrl(url) {
  const ref = parseGameUrl(url);
  if (!ref) throw new ChessComError('Link không đúng dạng ván đấu Chess.com', 400);

  let info = null;
  for (const type of ref.type ? [ref.type] : ['live', 'daily']) {
    try {
      info = await getJson(`https://www.chess.com/callback/${type}/game/${ref.id}`);
      break;
    } catch (e) {
      if (e.status !== 404) throw e;
    }
  }
  const headers = info?.game?.pgnHeaders;
  if (!headers?.White || !headers?.Date) {
    throw new ChessComError('Không đọc được thông tin ván này. Hãy nhập theo tên tài khoản hoặc dán PGN.', 404);
  }

  // Kho lưu trữ xếp theo tháng KẾT THÚC ván, có thể lệch sang tháng sau ngày bắt đầu.
  let month = headers.Date.slice(0, 7).replace('.', '/');
  for (let i = 0; i < 3; i++, month = nextMonth(month)) {
    let games;
    try {
      games = await listGames(headers.White, month);
    } catch (e) {
      if (e.status === 404) continue;
      throw e;
    }
    const game = games.find((g) => g.url.split('/').pop() === ref.id);
    if (game) return game;
  }
  throw new ChessComError('Ván này chưa có trong kho công khai (chưa kết thúc, mới xong, hoặc là biến thể). Thử dán PGN.', 404);
}
