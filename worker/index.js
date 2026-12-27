// The small part of the site that isn't a plain file: counting votes on the
// monthly question. Cloudflare sends only /api/ addresses here (see
// wrangler.jsonc); every page is still served straight from dist/.
//
//   GET  /api/vote?q=<id>                     the count so far
//   POST /api/vote  { q, first, final }       add one vote, return the count
//
// `first` is what someone picked before reading the other side, `final` what
// they settled on. Nothing about the person is stored. An address that sends
// too many votes in a minute is turned away; that check keeps no record.
import { DurableObject } from 'cloudflare:workers';
import { questions } from '../src/data/vote.ts';

const SIDES = ['yes', 'no'];
const open = questions.at(-1)?.id;

const json = (body, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// One of these per question, so votes that arrive together are counted in turn
export class VoteCount extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(
      'CREATE TABLE IF NOT EXISTS votes (first TEXT, final TEXT, n INTEGER NOT NULL, PRIMARY KEY (first, final))'
    );
  }

  add(first, final) {
    this.ctx.storage.sql.exec(
      'INSERT INTO votes VALUES (?, ?, 1) ON CONFLICT (first, final) DO UPDATE SET n = n + 1',
      first,
      final
    );
    return this.count();
  }

  count() {
    const count = { yes: 0, no: 0, changed: 0 };
    for (const row of this.ctx.storage.sql.exec('SELECT first, final, n FROM votes')) {
      count[row.final] += row.n;
      if (row.first !== row.final) count.changed += row.n;
    }
    return count;
  }
}

async function vote(request, env, url) {
  if (request.method === 'GET') {
    const q = url.searchParams.get('q');
    if (!questions.some((item) => item.id === q)) return json({ error: 'No such question' }, 404);
    return json(await env.VOTES.getByName(q).count());
  }

  if (request.method !== 'POST') return json({ error: 'Not allowed' }, 405);
  // Only from our own pages
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Not allowed' }, 403);
  const { success } = await env.VOTE_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'none' });
  if (!success) return json({ error: 'Too many votes from here' }, 429);

  const body = await request.json().catch(() => null);
  if (!body || body.q !== open || !SIDES.includes(body.first) || !SIDES.includes(body.final)) {
    return json({ error: 'Not a vote we can count' }, 400);
  }
  return json(await env.VOTES.getByName(open).add(body.first, body.final));
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/vote') return vote(request, env, url);
    if (url.pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404);
    return env.ASSETS.fetch(request);
  },
};
