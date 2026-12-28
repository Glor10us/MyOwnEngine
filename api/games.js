import { listGames } from '../src/chesscom.js';
import { endpoint } from '../src/vercel-api.js';

export default endpoint(async (q) => ({ games: await listGames(q.get('user'), q.get('month') || '') }));
