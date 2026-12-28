// DELETE with the session token removes the account and, by cascade, all its saved progress.
// POST {email?, firstName?, lastName?, done?, lastSession?} with the session token -> updated profile.
import { route, sql, auth, okEmail, clean, profileOf } from './_lib.js';
export default route(['POST', 'DELETE'], async (req, res, b) => {
  const p = await auth(req);
  if (!p) return res.status(401).json({ error: 'Signed out' });
  if (req.method === 'DELETE') {
    await sql`DELETE FROM training_players WHERE id = ${p.id}`;
    return res.json({ ok: true });
  }
  const email = b.email === undefined ? p.email : String(b.email).trim().toLowerCase();
  if (!okEmail(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  const first = clean(b.firstName) || p.first_name, last = clean(b.lastName) || p.last_name;
  const done = Number.isInteger(b.done) && b.done >= 0 ? b.done : p.sessions_done;
  const lastSession = typeof b.lastSession === 'string' ? b.lastSession.slice(0, 10) : p.last_session;
  try {
    const [u] = await sql`UPDATE training_players SET email = ${email}, first_name = ${first}, last_name = ${last},
      sessions_done = ${done}, last_session = ${lastSession}, updated = now() WHERE id = ${p.id} RETURNING *`;
    res.json({ profile: profileOf(u) });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'That email is already used by another account.' });
    throw e;
  }
});
