// GET -> {docs:[{id, data}]}; PUT {docs:[{id, data}]} saves them. Both need the session token.
// Each data value is the app's {v, u, del?} record; an older copy (lower u) never overwrites a newer one.
import { route, sql, auth } from './_lib.js';
export default route(['GET', 'PUT'], async (req, res, b) => {
  const p = await auth(req);
  if (!p) return res.status(401).json({ error: 'Signed out' });
  if (req.method === 'GET') {
    const rows = await sql`SELECT doc_id, data FROM training_progress WHERE player_id = ${p.id}`;
    return res.json({ docs: rows.map(r => ({ id: r.doc_id, data: r.data })) });
  }
  const docs = Array.isArray(b.docs) ? b.docs.slice(0, 50) : [];
  for (const d of docs) {
    const u = Number(d?.data?.u);
    if (typeof d?.id !== 'string' || !d.id || d.id.length > 200 || !Number.isFinite(u)) return res.status(400).json({ error: 'Bad document' });
    if (JSON.stringify(d.data).length > 1_000_000) return res.status(413).json({ error: 'Document too large' });
  }
  for (const d of docs) {
    await sql`INSERT INTO training_progress (player_id, doc_id, data, updated_ms) VALUES (${p.id}, ${d.id}, ${JSON.stringify(d.data)}::jsonb, ${Math.round(d.data.u)})
      ON CONFLICT (player_id, doc_id) DO UPDATE SET data = EXCLUDED.data, updated_ms = EXCLUDED.updated_ms
      WHERE training_progress.updated_ms <= EXCLUDED.updated_ms`;
  }
  res.json({ ok: true, saved: docs.length });
});
