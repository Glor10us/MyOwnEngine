import { listMonths } from '../src/chesscom.js';
import { endpoint } from '../src/vercel-api.js';

export default endpoint(async (q) => ({ months: await listMonths(q.get('user')) }));
