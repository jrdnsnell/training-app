// POST {email} -> session for that account, or 404 when the email has not signed up.
import { route, sql, okEmail, session } from './_lib.js';
export default route(['POST'], async (req, res, b) => {
  const email = String(b.email || '').trim().toLowerCase();
  if (!okEmail(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  const [p] = await sql`SELECT * FROM training_players WHERE email = ${email}`;
  if (!p) return res.status(404).json({ error: 'No account with that email.' });
  res.json(session(p));
});
