// Shared helpers for the API routes. Files starting with _ are not routes on Vercel.
import { neon } from '@neondatabase/serverless';
import { randomBytes } from 'node:crypto';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const sql = url ? neon(url) : null;

// Tables are created on first use, so no manual setup is needed in Neon. The training_ prefix keeps
// them apart from any other tables already in the database.
let ready = null;
export function setup() {
  if (!sql) throw Object.assign(new Error('DATABASE_URL is not set'), { status: 500 });
  ready ||= (async () => {
    await sql`CREATE TABLE IF NOT EXISTS training_players (
      id text PRIMARY KEY,
      email text UNIQUE NOT NULL,
      first_name text NOT NULL,
      last_name text NOT NULL,
      token text UNIQUE NOT NULL,
      joined timestamptz NOT NULL DEFAULT now(),
      sessions_done integer NOT NULL DEFAULT 0,
      last_session text,
      updated timestamptz NOT NULL DEFAULT now()
    )`;
    await sql`CREATE TABLE IF NOT EXISTS training_progress (
      player_id text NOT NULL REFERENCES training_players(id) ON DELETE CASCADE,
      doc_id text NOT NULL,
      data jsonb NOT NULL,
      updated_ms bigint NOT NULL,
      PRIMARY KEY (player_id, doc_id)
    )`;
  })().catch(e => { ready = null; throw e; });
  return ready;
}

export const newId = () => 'p' + randomBytes(9).toString('hex');
export const newToken = () => randomBytes(24).toString('hex');
export const okEmail = e => typeof e === 'string' && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
export const clean = (s, n = 80) => typeof s === 'string' ? s.trim().slice(0, n) : '';

// The group code lives in the Vercel env var GROUP_CODE (group_code also works). Not case sensitive.
export function codeOk(code) {
  const want = process.env.GROUP_CODE ?? process.env.group_code;
  if (!want) throw Object.assign(new Error('GROUP_CODE is not set'), { status: 500 });
  return typeof code === 'string' && code.trim().toLowerCase() === String(want).trim().toLowerCase();
}

export const profileOf = p => ({ email: p.email, firstName: p.first_name, lastName: p.last_name, joined: new Date(p.joined).getTime() });
export const session = p => ({ id: p.id, token: p.token, profile: profileOf(p) });

export async function auth(req) {
  const t = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!t) return null;
  const [p] = await sql`SELECT * FROM training_players WHERE token = ${t}`;
  return p || null;
}

// Wraps a handler: JSON body, method check, table setup and error replies.
export const route = (methods, fn) => async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!methods.includes(req.method)) return res.status(405).json({ error: 'Method not allowed' });
  try {
    await setup();
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
    await fn(req, res, body || {});
  } catch (e) {
    console.error(e);
    // preview deploys include the real error to make setup problems easy to spot
    res.status(e.status || 500).json({ error: e.status ? e.message : 'Server error', ...(process.env.VERCEL_ENV !== 'production' && !e.status ? { detail: String(e.message || e) } : {}) });
  }
};
