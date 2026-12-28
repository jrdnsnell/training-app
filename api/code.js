// POST {code} -> {ok}. Lets sign-up check the group code before the photo step.
import { route, codeOk } from './_lib.js';
export default route(['POST'], async (req, res, b) => res.json({ ok: codeOk(b.code) }));
