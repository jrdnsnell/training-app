// POST {code, email, firstName, lastName} -> session. An email already signed up logs in to that account.
import { route, sql, okEmail, clean, codeOk, newId, newToken, session } from './_lib.js';
export default route(['POST'], async (req, res, b) => {
  const email = String(b.email || '').trim().toLowerCase(), first = clean(b.firstName), last = clean(b.lastName);
  if (!okEmail(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  const [had] = await sql`SELECT * FROM training_players WHERE email = ${email}`;
  if (had) return res.json({ ...session(had), existing: true });
  if (!first || !last) return res.status(400).json({ error: 'Enter your first and last name.' });
  if (!codeOk(b.code)) return res.status(403).json({ error: 'That group code is not right.' });
  const [p] = await sql`INSERT INTO training_players (id, email, first_name, last_name, token)
    VALUES (${newId()}, ${email}, ${first}, ${last}, ${newToken()})
    ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email RETURNING *`;
  res.json(session(p));
});
