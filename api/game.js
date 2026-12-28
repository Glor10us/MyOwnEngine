import { findGameByUrl } from '../src/chesscom.js';
import { endpoint } from '../src/vercel-api.js';

export default endpoint(async (q) => ({ game: await findGameByUrl(q.get('url')) }));
