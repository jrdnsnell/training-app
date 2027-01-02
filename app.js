{
/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const ds = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => ds(new Date());
const plus = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
const diff = (a, b) => { const u = s => Date.UTC(...s.split('-').map((x, i) => i === 1 ? x - 1 : +x)); return Math.round((u(a) - u(b)) / 864e5); };
const dow = s => (pd(s).getDay() + 6) % 7;
const monday = s => plus(s, -dow(s));
const nice = (s, o = { weekday: 'short', month: 'short', day: 'numeric' }) => pd(s).toLocaleDateString('en-US', o);
const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) && n >= 0 ? n : null; };
const P = { tune: 'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0M5 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0', program: 'M5 4h14v16H5zM9 9h6M9 13h6', x: 'M6 6l12 12M18 6L6 18', ok: 'M5 13l5 5L20 7', l: 'M15 5l-7 7 7 7', r: 'M9 5l7 7-7 7', plus: 'M12 5v14M5 12h14', dots: 'M5 12h.01M12 12h.01M19 12h.01', down: 'M6 9l6 6 6-6', up: 'M6 15l6-6 6 6', logout: 'M14 4H5v16h9M10 12h11M17 8l4 4-4 4', bench: 'M12 4v11M7 10l5 5 5-5M5 20h14', skip: 'M5 5l9 7-9 7zM18 5v14' };
// solid icons supplied by the owner; a saved heart fills in its outline
const SOLID = {
  today: 'M12.66 2.25c-.38-.33-.94-.33-1.32 0l-8 7A.98.98 0 0 0 3 10v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V10a.98.98 0 0 0-.34-.75zM19 20H5v-9.55l7-6.12 7 6.12z',
  plan: 'M19 4h-2V2h-2v2H9V2H7v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M5 20V8h14V6v14z',
  library: 'M11 3h2v18h-2zM15.96 3.22 15 3.5l-.96.28 2.5 8.5 2.5 8.5.96-.28.96-.28-2.5-8.5zM7 3h2v18H7zM3 3h2v18H3z',
  bolt: 'M19 9h-5V3a1 1 0 0 0-.69-.95c-.41-.13-.86.01-1.12.36l-8 11a1 1 0 0 0-.08 1.04A1 1 0 0 0 5 15h5v6a1 1 0 0 0 1 1c.31 0 .62-.15.81-.41l8-11a1 1 0 0 0 .08-1.04A1 1 0 0 0 19 9z',
  swap: 'M16.22 2.58V5h-.75c-.6 0-1.16.26-1.54.72L10 10.44 6.07 5.72C5.69 5.26 5.13 5 4.53 5H2v2h2.53l4.17 5-4.17 5H2v2h2.53c.6 0 1.16-.26 1.54-.72L15.47 7h.75v2.42c0 .48.56.75.94.45L22 6l-4.84-3.87a.58.58 0 0 0-.94.45M16.22 14.58V17h-.75l-2.86-3.44-1.3 1.56 2.63 3.16c.38.46.94.72 1.54.72h.75v2.42c0 .48.56.75.94.45L22.01 18l-4.84-3.87a.58.58 0 0 0-.94.45Z',
  done: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8M11 12.59l-2.29-2.3-1.42 1.42 3.71 3.7 5.71-5.7-1.42-1.42z',
  clock: 'M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8M13 7h-2v6h6v-2h-4z',
  heart: 'M12 4.73a6 6 0 0 0-8.24.23C2.62 6.09 2 7.6 2 9.2s.62 3.11 1.76 4.25l6.83 6.77c.39.38.9.57 1.41.57s1.02-.19 1.41-.57c1.56-1.54 5.31-5.25 6.83-6.77C21.38 12.31 22 10.81 22 9.2s-.62-3.11-1.76-4.24A6 6 0 0 0 12 4.73m6.83 7.3c-1.53 1.53-5.27 5.23-6.83 6.77l-6.83-6.77C4.42 11.28 4 10.27 4 9.2s.42-2.07 1.17-2.83S6.93 5.2 8 5.2s2.07.42 2.83 1.17c.13.13.23.28.37.46.19.26.5.38.82.38.31 0 .63-.17.81-.42.11-.14.21-.29.34-.42 1.51-1.51 4.15-1.51 5.66 0C19.58 7.13 20 8.13 20 9.2s-.42 2.08-1.17 2.83'
};
const ic = n => `<svg class="i${SOLID[n] ? ' solid' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${SOLID[n] || P[n]}"/>${n === 'heart' ? `<path class="full" d="${SOLID.heart.split('m6.83 7.3')[0]}"/>` : ''}</svg>`;
let tt; const toast = m => { $('#toast').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('#toast').textContent = '', 3200); };

/* ---------- storage: local copy first, then this person's private cloud list ---------- */
// every document is {v: value, u: saved-at ms, del?: true}
let mem = {}, dirty = {}, uid = 'local', col = null, sync = 'wait';
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
const load = id => { uid = id; const s = lsGet('hcfc-' + id) || {}; mem = s.mem || {}; dirty = s.dirty || {}; };
let wiped = false; // set once the account is deleted, so nothing is written back before the reload
const keep = () => { if (!wiped) lsSet('hcfc-' + uid, { mem, dirty }); };
// tm-session ({id, token}) is set by join.js when this device signs up or logs in
load(lsGet('tm-session')?.id || lsGet('hcfc-last') || 'local');
const G = id => { const d = mem[id]; return d && !d.del ? d.v : null; };
const put = (id, v) => { mem[id] = { v, u: Date.now() }; dirty[id] = 1; keep(); push(id); };
const drop = id => { mem[id] = { v: null, u: Date.now(), del: true }; dirty[id] = 1; keep(); push(id); };
const all = pre => Object.keys(mem).filter(k => k.startsWith(pre) && !mem[k].del).map(k => [k.slice(pre.length), mem[k].v]);
const wait = {}, busy = {};
function push(id) { if (!col) return; clearTimeout(wait[id]); wait[id] = setTimeout(() => send(id), 700); }
async function send(id) {
  if (busy[id]) return push(id);
  const d = mem[id]; if (!d || !dirty[id]) return;
  busy[id] = 1;
  try { await col.doc(id).set(JSON.parse(JSON.stringify(d))); if (mem[id] === d) { delete dirty[id]; keep(); } sync = 'ok'; }
  catch (e) { sync = 'err'; if (e?.code === 'unavailable' || e?.code === 'resource_exhausted') setTimeout(() => push(id), 8000); }
  busy[id] = 0;
}
function take(snap) {
  let ch = false;
  for (const s of snap.docs) {
    const c = s.data(), m = mem[s.id]; if (!c || !c.u) continue;
    const beaten = m && dirty[s.id] && m.u >= c.u && !(s.id.startsWith('log_') && c.v?.st === 'done' && m.v?.st === 'active' && !m.v.redo);
    if (beaten || (m && m.u === c.u)) continue;
    if (m && !dirty[s.id] && m.u > c.u) continue; // older cached copy
    mem[s.id] = JSON.parse(JSON.stringify(c)); delete dirty[s.id]; ch = true;
  }
  if (!snap.metadata.fromCache) { sync = 'ok'; Object.keys(dirty).forEach(push); }
  if (ch) { keep(); if (!$('#ov :focus') || !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) draw(); else drawMain(); }
}
// Calls the Vercel API in /api. Network and server failures carry code 'unavailable' so saves retry.
async function api(path, { method = 'GET', body, token } = {}) {
  let res;
  try {
    res = await fetch('/api/' + path, { method, headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  } catch { throw Object.assign(new Error('Could not reach the server'), { code: 'unavailable' }); }
  let data = {}; try { data = await res.json(); } catch { }
  if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed'), { status: res.status, code: res.status >= 500 ? 'unavailable' : 'http' });
  return data;
}
window.api = api;
// The progress list for one account in Neon, shaped like the collection the sync code expects.
function progressCol(token) {
  return {
    doc: id => ({ set: data => api('progress', { method: 'PUT', token, body: { docs: [{ id, data }] } }) }),
    onSnapshot(cb, fail) {
      const pull = async () => { try { const r = await api('progress', { token }); cb({ docs: r.docs.map(d => ({ id: d.id, data: () => d.data })), metadata: { fromCache: false } }); } catch (e) { fail(e); } };
      pull(); setInterval(pull, 30000);
      addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
    }
  };
}
async function connect() {
  const ses = lsGet('tm-session');
  if (!ses?.id || !ses?.token) { sync = 'off'; return drawMain(); }
  const id = ses.id;
  if (uid !== id) { // first visit on this browser, or another person signed in
    const anon = uid === 'local' ? { mem, dirty } : null; load(id);
    if (anon) for (const k in anon.dirty) if (!mem[k]) { mem[k] = anon.mem[k]; dirty[k] = 1; }
    lsSet('hcfc-last', id); keep(); lsSet('hcfc-local', null); draw();
  }
  col = progressCol(ses.token);
  const t = setTimeout(() => { if (sync === 'wait') { sync = 'slow'; drawMain(); } }, 10000);
  col.onSnapshot(s => { clearTimeout(t); take(s); }, () => { clearTimeout(t); sync = 'err'; drawMain(); });
}
window.appConnect = () => { if (!col) connect(); };

/* ---------- settings, program, sessions ---------- */
const cfg = () => ({ unit: 'lb', sound: true, rest: 5, ...G('set') });
const prog = () => { const p = G('prog'); return p?.on ? p : null; };
// weighted lifts always log a weight; the Settings switch adds it to every other gym exercise
const hasW = p => p.kind === 'w' || !!cfg().allw;
const conv = (w, from) => { const to = cfg().unit; from ||= to; return w == null || from === to ? w : from === 'lb' ? w / 2.20462 : w * 2.20462; };
const r25 = w => Math.round(w / 2.5) * 2.5;
const tpl = ref => { if (ref === 'offfeet') ref = 'skills'; const m = /^w(\d)d(\d)-/.exec(ref || ''); return m ? planDay(m[1] - 1, +m[2]).find(s => s.ref === ref) : LIB[ref] ? { ref, ...LIB[ref] } : null; };
const progKey = (p, ref) => `${p.id}-${ref}`;
const RENAMED = { '1 Mile Aerobic Run x2': '2x Mile Run', 'Skills': 'Technical work', 'Off-feet conditioning or skills': 'Technical work', 'Off-feet conditioning or technical work': 'Technical work', 'Upper extras': 'Upper body gym', 'Rest and recover': 'Recovery' };
const nm2 = t => RENAMED[t] || t;
const addSess = (id, a, date) => { const t = a.ref && tpl(a.ref); return { ...(t || { time: a.time ? '' : 'Any time', blocks: [] }), key: `a-${id}-${date}`, add: id, date, type: a.type, title: nm2(a.title), at: a.time, note: a.note || t?.note || '', ref: a.ref || '' }; };
function on(date) {
  const out = [], p = prog(), mv = Object.fromEntries(all('mv_'));
  if (p) {
    const i = diff(date, p.start);
    if (i >= 0 && i < 42) for (const s of planDay(Math.floor(i / 7), i % 7)) { const key = progKey(p, s.ref); if (!mv[key] || mv[key].to === date) out.push({ ...s, key, date }); }
    for (const k in mv) if (mv[k].to === date && k.startsWith(p.id + '-')) { const s = tpl(k.slice(p.id.length + 1)); if (s && !out.some(o => o.key === k)) out.push({ ...s, key: k, date, moved: 1 }); }
  }
  for (const [id, a] of all('add_')) if (a.date === date || (a.every && date > a.date && dow(date) === dow(a.date) && (!a.until || date <= a.until))) if (!(a.ex || []).includes(date)) out.push(addSess(id, a, date));
  // recovery only shows when it is the only thing that day
  return out.some(s => s.type !== 'recovery') ? out.filter(s => s.type !== 'recovery' || s.add || log(s.key)) : out;
}
function find(key) {
  if (key.startsWith('pre-')) return { ...tpl(key.slice(4)), key };
  if (key.startsWith('a-')) { const date = key.slice(-10), id = key.slice(2, -11), a = G('add_' + id); return a ? addSess(id, a, date) : null; }
  const i = key.indexOf('-'), s = tpl(key.slice(i + 1)); if (!s) return null;
  const p = G('prog'), m = /^w(\d)d(\d)/.exec(s.ref), mv = G('mv_' + key);
  const bn = mv?.to === 'bench'; return { ...s, key, bench: bn, date: (bn ? mv.from : mv?.to) || (p && p.id === key.slice(0, i) ? plus(p.start, (m[1] - 1) * 7 + +m[2]) : G('log_' + key)?.d) };
}
const log = k => G('log_' + k), done = k => log(k)?.st === 'done';
const doneLogs = () => all('log_').filter(([, l]) => l.st === 'done').sort((a, b) => b[1].d.localeCompare(a[1].d) || (b[1].t1 || 0) - (a[1].t1 || 0));

// heaviest set logged for a lift in week 1 of this program run
function week1(ex) { const p = prog(); if (!p) return null; let best = null; for (const [k, l] of all('log_')) if (k.startsWith(p.id + '-w1d')) for (const s of l.x?.[ex]?.sets || []) if (s.ok && s.w) best = Math.max(best || 0, conv(s.w, l.unit)); return best; }
function lastSets(ex, not) { const l = doneLogs().find(([k, l]) => k !== not && l.x?.[ex]?.sets?.some(s => s.ok)); return l ? { d: l[1].d, sets: l[1].x[ex].sets.filter(s => s.ok).map(s => ({ ...s, w: conv(s.w, l[1].unit) })) } : null; }
const fmtW = w => w == null ? '' : String(Math.round(w * 10) / 10);

/* ---------- pictures ---------- */
const ARTOF = { fitness: 'fitness', gym: 'lower', activation: 'activation', mobility: 'mobility', recovery: 'recovery', team: 'team', match: 'match', skill: 'technical', offfeet: 'conditioning' };

// List thumbnails (the bg/*-s.webp files) are built in, so they paint together with their icons instead of loading after the covers.
const TH = {
  activation: 'UklGRpADAABXRUJQVlA4IIQDAAAQIgCdASq0ALQAPj0ei0SiLqESm31Q6APEtLdnQGJ6vjmNTSp17T3A0YD5+BAMmkW0045v80AE4a5Z45lpnqbVBf8219Iai3C4eKyfQssrc2vxOCgr6omgJF/ahXTYCDCsV446YrIKC2619qA4fFHuO9jJDOZFzoUyWh+AZU6a/icfq1p1pPS4MBeqrMHXvfLUIgWgdZ/0d3flgKqJSri2/pN04sp4T5uPSTsW5OIflJ76d3jgyZn4jaMzJ3HrjRglneLy4EYFe9toI3ygMajLW5rvYHgJ1/vxvJpt1B8NmMJXBoD8ZRQui0jGyxaE8tIXZUbjhstDkAimV0ZOm+8+PVDs1mEf/75txUwdKx4excojFPhL/fraAAD+y8f/4tDHPbzrq//ln+orjZxyJ14aiVPmaa25tKakUEZ9Ryu8h2UMI+cC0U5u7zOdqeunm281ZfiLe6feHZHWm94nxtE3zN7mJbSPvvl+iPUJbg5SdU02rOUWbqDZBH7ZfQR6HUsI0ci1a9P7yfvSynNapvuoCOpIMFrnwUygNIKFgTtSUgJh5sDpNiKfiJSTITVJpRL91iZT0w0HnlYyOde6XnWZAswcqHWRFtea7D3X/z+a9IRjpopDSuJPr4fNGNhMfHn3ZWLoBsvaqvS4ey7ibzAEULObjouL8QtSsAchDrQfaSh10IReesYtv075UX9cZa7fFJ+w2THD9ym2rCqE2ugfoGenQNBANdtEndYyIAFwp0R4UG8lKeyjOH0b3BasC4T3xvw4XtS50k/ngqRmgtfojuZwM5NS8laQZyw6W5hPYDgcqCWPNwic/eM/Ei59d43Ta7Bs+Y4SpRnBe+m3HgeOdaIwUjZa6WJ1s/1Q6lAnExiauwmaVedv7QdCb8GGiF4Y2MuTpuRdvEg+yj+tdE8hFjZVnRYspeVfOKvs+VPAOcJ/IkHKXDPuD7b+aLmK2Xl1aGAo8DtN149dx/FE6Gatk3iwdjWFJEe1H66YG6aWSY2BuLA2M+Op9I/GshcmJ8YZvkq4S0Gdpbov+f1+YPVfuaq1oaRtwD/NA9Vz/JEajZkexs8vEEqV/nxEzYdopqEWNYPH5ovdXUCVE9Yxqub2RppUrnXItXt3WdPHiewdDz5qBpqA6VCtDAZfX8bedJ5ChZNnK75cXX974RKD9uIjhcCE0KLwB8xtD6nV8kFGIL0AAAA=',
  conditioning: 'UklGRmIDAABXRUJQVlA4IFYDAABQJwCdASq0ALQAPj0ejUSso60SmLSI0APEtLdwIG3/7DclaoebbCW/8gMDeRLVO/3HAQqlyUqovG4/3qtBkNY36UDdrI43ZhMS+wfQpLylUzigZ/l/4vddcSpyS+mHWb9IGCsfPwLs8bQqUH12D1bJzlGRVpMzX5BWbR1VQdE2M+TAHL8wR/cATHnraa8KPg/8VTQj24ja1619mysM8LfpZUpbxBBH/2PbnYhyWMiZ8QfWdGWQDuccdSNVGkVa6gp+3mXppHzjNfyztH8Zt13I5+vNJKAICA94Ehd+2eVtYzCSqAmsK/CStmJihtH4Csgwq7tjU/2kDAcKY9X9W3tcPCAgre9EL5yhwkrsreAaMY4J5I2+6OypfgvFQDw7KrvDrrFIbC0iJjpHMTGJxwhhsRmbv0Fsrx3OuZ4R5OnLnDW5AAD++zXt+HDSduXlg0TsgekzbLzwUBzH6MRt9vwQ1L4C3PEAHZN2cofIHGjWkQI7rhx/1faOSvgpza797qcCIwc4Hs1RB7eo6HXQbe+AiywEGsLIjWRH6xvc3XjkiGYOlciNlcNBGZy4QAmJZHZIjWbPkCpSe7pshqnFyFg6VSeQzXGCAYHVSz32VniqTbhSzsKhRv6Sa1XXLHVf7MHhO5CCQieoAkrm8QTytVe+fVg2Tlzp10jeZYA4dMTfx9920263iDJVzqpVOxg8NSjJ/3iK5QtB5T+kq0dkSfI735LT9aEsxX9TzbhlQ8cUz2WB+SgOMyksi6VNsvxEkHgooWqRR0fvBLuA5yIM1L8va4sYipJYLc5OKUouVW56JycMx5/nInsFccMfwH2JlMpAo0N4yAQrGlZoB6cKUmUvGgRLJUoWJ8z97CBLMHwtXWx3pzdtILJkRNNI5zNfvkUZ/MGnZk+AP32l7vAN9eHD4HWPBTyIpTP9DbgUrQnJIn7wvm2Yg0arWMsp94MXXOxhITJZbkwAoHZHdm4gsEiuGzmWiDZcmNoUIjmlTr8YUOooUn8pbeLR0LaOkbGjDpCBe2LJwuCphjtM8hLR3U+VbauCE6Y4hnENtD7gCslgW2JY7wDbDrMPURqJMb+MO5LejiQku/6Nocri1eAOnE3RFln/LL29kjCB3/Y9xJN8IbR6AAAAAA==',
  fitness: 'UklGRs4EAABXRUJQVlA4IMIEAADQNwCdASq0ALQAPj0ci0SiLyoTWE148APEs5bAxPWCRBmI2VqT7xwcaaj6tr/9w7/fz09fBv+ns/zYACTql7OfLGOaleivm02KaUX1XbxwZpywbz9Gry6pAuWvy/Z1LwoA71rdxUTT0EtUA3X1z30kgGOXb3IAvq7b/nP5DipKW4B8WgoteUgmumiGu66vA/wNfLCxn9nCGI/uH3cRxXsmn7Ypwx13TN4n63AseXxJc2wDF+pw0VnhW/pDGdY5cb7XxoDDfR6XNQbubItRgjCqhuxD4C/0bSWsLQ5uVyipwLXSdmo8essF6Qu7qAVEWtKs0nN5E+0+od0GhWBY1ricFro4rsxaopSzkejQSDKrCLZNv90ZcBqP/hPm9yy9Dcs5zkZh4tIwO4K/50nvtW++2ZIZAWsEJWr/d3aHx0jc8TP2GeRq5KFcm6KKVAdBn/68UeEtgwHTRyE2/1zUGzB5pLFU6V2ykN/n4hRDfL+l91O8CMWBLLc+mW91RdwdeC85f+Bb9ZJTJYMHeWoIaAk3YEJt8pk/RJZNv8z2SlI9kYUffH8TiPc7/jbg50YC8qkXxWeoBUY5+hpRnT/sWx3gIgPJPKyfgAD++uG1oHlWP329SebkMpDNGBh6zcqRe3m0v32gnoZhfKDOtAUY160mSJo0+SWjGWaxyLZ4cTab2tsZdvWmXrg6PuhJNQMKgA9EnV5yTAPVmWXr6jVV1vvWLY4F6VRBgF4i1BrpVcl3TnpqJ54x7m8KmzOuTHYDtA1znce4GCOZKoW1v2qOf/nr8XIPv4E/TYy8UzggBqI9Twlds/TEN/8IPHSnX/ruS+03vISa8olcMgjsfcKBYAaSfOTh/MLVNTaVh05NxT+o3l5TAd9WpcHhYW6uUxzO0ijU5UAJa6ubJRUm/rZI8PFSBLG0e1z7GJwt9RhTCWCt8S6A/iF/NYxRREl90YgLiXomKmmn+Rauj2mriodqKszWGXNLUEbZ/OzuVm/bBVaHm6+Vjh6qBlwGZEHTFzPtAoyBmMHFcKq+PUEJ1ytRgMLJ96o7fSz8LUihoyYTx/aeKwyjLKG3F5eMl3xqqYhVX1A73qTvene1agH6oUT0RbQmFi/q7CEtGtG0HJcq4dapnviX9CMac6lL6pNXb0iuiDiuLGghkgU1+WerPbmE/ne1EaQ3IP3fcsZF2mi3nU0DvGRjPdU4QMmuVN/kW5J4cFZw8WQ3y5YgFsgfQVq+K/SNpdJkYIfrrexw4t2N8kZvDeOuk1e9w7yGQ/GI9lDcwAhkeMlMCDExoKNugJDxkovhendSh9BURmZtPfTtD8QWizBiFZE1B1J1184N7dMiOwJEbBZQCW9nBfJbvGkhC5Lcf2tWaMPh21oJ4pJ2/NqLQ0j4WuJYTm8lVXE0RelCFW806W9Z0c/seimtmhCGIYkYfYLgz9g8qZmLowwdvAcORZzFUIfgVp00e6KI2mbsMGTCSttZpcHnyJ1fIU46bLwgivE2ClUb4TFuK+qv03KbBT/VsFe5crPKVi6y5yELSgeb/skZh6oC6cWyZLC3pOzpZZ15mSkyWHh+/RnPb5SlZccd94cAfy+H0mx5ZtU5ed73rh0aIjsGfJwSIEaB3bJAAAA=',
  lower: 'UklGRkgDAABXRUJQVlA4IDwDAACQIACdASq0ALQAPj0ejEUiIaMQJTQwA8Szt3AeTOUJML1uUoeXarbf/pgFD43QxZ6YgKMVe33r//7/DBNi2WEU9IlUiOYlQzI5nSf4z+ZB75ML/SXwfAD6KiWQ3e7fX26KvNbUN/3XuKkKIY1ftgOSLso3AfmVz4sL8kmriszFuvx7z5OwszGOz1LlhsdltA/aHZ6HuAk4sV064FNM2SwH8hN/1Ls2KvAT/s3c1WfFcWIUWsTv//Ve5jHW4stJlYZImQiifggRm3Yzf+EgzgM9DRFE0Pr9rNTc+x60t/ulh9MlzhywRQA7b3QeK458m+H7z+ske3JK7uZ0Q0KOEJePCnHNUaVdhXHlKjR0AAD+8LAWcP/cfzl+cqYvMQKYTfvEGoV1XjFdDW4JztAwissgUfdL9Mh63xldm/nVuO/sXucx3jnXk/20w4erunPQLVZ1viGVijLftwoJkWcJjbVCIeMchawTwan97NADTDErnsi7iRBOYb+kTFkPPzeWXelZRvJvT77QFuPWZtzZUlZ4bOLsSZX92u5hjnQxNAPildsCZYq7ArP3ssnnBybTeZtHcah1RsXIA5pGsmfp/pZYkGact5t2XCyeNgc49MRTwExzZyxHYB/KD4mj7K61NZtFVdvTBlaHTxpCfBNYutIa1Ey6TsCqEwXPvMxZa9G5/A4v4VNKT7eHoedfUeArrlQcJeToWuY22VDff7+3ejVjtVkKBzCP3E2zg8NzqnmkesHpAtZaI/t0O7p551RAc9+1rbn3v6AZi9uBsuWmqHh+jTqyK6PtVS8yt+0pTt+Jnadt4/KJIHmydHCQeXnKJrdpZWpJzXScVBjJ4fNN9rHthFz1lOa4FpmMMOk6IxPpcSOBO/8rYvhL8N6p/YBS8BIsSqQVa3cGEWuYXERIm0jk6vQhbQax15Fh5gtl6EPu+MbLOjqs9fgTO/YmjFG5nWzKeRYq9kir712uljXxLmGFJwteJHE31KnKd29v7UY9XV9vtnQgry50f2OwzT+vJ9bVLGnn/u9Cb9mzx/vOpgDWJc9qnXYW7Hg4S1wDXutXTcLgEWDLTsUmIo6ezIp4iX1mwak68VLg50AAAAA=',
  match: 'UklGRtoDAABXRUJQVlA4IM4DAABwKQCdASq0ALQAPj0cjEUiIaSjodYKEJAHiWdu4DWpP6MIFlA5U99zlVtPa+A/PakRLlVbM/SFtiESYgrZnCdKxFVNBLVElswwWmRR1YD7OMuMV1Z1Ao2ktu0YWycDXUyEnrxrOqDLfbLIAYteX1dj06VSR1fmAddoSBPoGP/Je/zfqNXPp8Hey3O6Mmnt/8ZmXr12hc7xWebq1ztoqjYh7nrXKRjxGZ3+/qvISpkusL5mH/32GoUtphvaklqn3e6BfrjuynQgoT+H1nCs7NE9VoYy0YsKpAjxvxwggpEC3AZ9WfUmKfGBJu/jVK1KaQrCwB46LIdb8jHh+Y5R0M8LvloF4UidlTKep5qqWYl5TQYA1f68xDEqCmgD+T1ObJLCzQyjGIWsoVLRY04F9z/skB7M3o+wsVuBK3nolydSEDC/evYvecUV0URp9GD0CnvLHOBAAP7/YTo5zjW5tO5u9XUuMkcLEAk8j2RkLEUy9WonU/+9F8zqgyssj+PhW3F6DdnvAV/0WsHDEJsgx+j0ZR28lXQlhzcUEpekNfpaePuSw02L0R9ec/XaH0bssD/UwielBVV50J/ZiALT4Y9VtAK1H1BT+6q7D85SMb0W7TJ7vWaFZZHfXwqQ/bzinj4R9rx6eMp13Uyce8iAyM8qVLkx9Y/VMYDKYBuzhPk2RrRL762sqX9fRLtOg4B7ogc/RP6+3Q3fJ5Uwgv9+0t+02ZaWmvAhcFOD/MPOfszZI1DUXAYjDeOMsTFnO+vYbVHwljCbol4uy+T0rntttDhcaL9g2nggT5fwRDXXhi1Ao3EKoBR4N+GtsZ/sFqtgzBw7A4BAtGzqorOmGyoT4jRo3py+C7TRc/V8HcfGeyEJIZE5xWsYlISj2kClOjJ3oA3/4DUQlj17bpRiBMcgtyzdRolxgWx3xolztMB8ZrepEtHs8ICJfBy2orE37LSmaPaTVP0CXd9Rd0G0dBSmqzoqT/ZcrgeSF5GKjxjuJID7MWzWcCMC1rHDBgMFFmwEwi3APeyUtNI6QCnL8BgugW8b39wOM40l1DXDrq5oWsB/0xbcDwKkqnK4V4UZwrAPNiKMIlwzio/egqEjEXIfntjXGoQCnns1y3XPHl4OkBaQr2KZ9VJmATKEfwqDbXyGslfw8JPCK9NYe5XMM02TMiyFdEyo59Ri7ARiSQZkcdYhmS0mkLPf8XayeShEmlCXaFa+zUuA9o4H/8FkbprZl9LrMwTHoVVQR/MppMomhYqz40/9yjDZVpV9qS38EzclayOhKvsO0f0zsn8t/4AAAA==',
  mobility: 'UklGRmADAABXRUJQVlA4IFQDAABwJQCdASq0ALQAPj0cjESiIaYSCOU8YAPEtLdwHFys0xuGLq0GFm/Hw6urP/+oK+oeNkDTQrfvxQz0sARdR6Yzngey7CRnmeMHrmU7amK3cfc5LyRJvQh/+DphWyxUrkf9Fi7CI5lKsHdSqPCdjDQWJWVRqF5Xu/edamNBxylmFR7HldDCNBImbTncwm4ZhtlhFJj342Fk8o8yWtQMwf4t26BIIc+VledEQU4wrlY1DXP/Gf8RpeW9/HQB2NHYnluoSR3gS4BiXitDiLqsr+kbfAt3KAHVWP8srAhg6NImjs0a09cLhRIAAtjkcB71u3WY5VDqJrDeTCpGsDhmkAgVe/Kt9PeQClsycfblC6n97g37NGHxRCSoSbIuznm4SS/tuLr8faA9uoIciJo5+s1g61WI4AD+hM//Y/zP+Rom1pknY8COcl1TxuifaRgTG+gWTYD+ITv0KMCE3lCAcY95lSk41nBUpefvumgVqPIvRhGDyfwbUx7Xcs3zmt/+glhwIY3e38i7HocHPGkzYpxuWjot7pFeV8BCQQK/cb1NoveJKX6DAt2IEHcmRIZcq/QlL9n4lmDYrF4acY00iVKg2sD7mb3SpeygoKfEX06r5ej2u1DQgv7I5dL5d4slnzdDX+CY4clL6bezv9UXjn8WgSceZV8rUVkxvfq4x4bTN35LcLUb7S7qwZJKrrGMAlMEg8/JGyLMGOrwvRgBlhvbv9SVifijK7VImuo2FKI5S9+CyK4nNUhuejvUe0sarFnsUpFXjiwb30RK5VRTqXfncdpCQao+IaqN0rxYmspxM9az/vNlBT0+UEpCTnC3srotD50cYiT5lW5KGnejYDow9Wv9MuohC4eap2lfyvvQ6gDRdpVT/5AwxW+SFqj+LRMhXEIXff5cRsrp1e6rJC2aYOasvc+X7JhpNgkuwV8x3MxPhOW0FPTZSxryeN9hueH5QLRMbEP6Vxb4oYrXVvHj5lCURqSJ+qVPYbUq8hfVxTB2FPmEAzd5ivSoZ/D5s69f+LUQm4OVQkyiB+gtKhHa9QrKMhQc62tc96okONI9aTI5qw4nOxdLy2w1+3WJT3URHB4AGS5cVeheb6keG8hiqc3UzLNw0VUXjlb4WgnkEdAAAAA=',
  recovery: 'UklGRnICAABXRUJQVlA4IGYCAADwHwCdASq0ALQAPj0ei0UiIaEQJaQgA8S0t3AeVFV31oq2e1dW7ed4QUn/l+nfRv3AVWct2lYgIxRTgej9HOPCC87AOPGXOdperc8JNi5sqv8/ddrb7Xbd4wggA9uFJEzRRmfXaecAiZfHVKF0DkJgQtyWi7j5GAPX/tCDzk2woVmD77l9CQXNpRiWwYOSpk5XDe+lo4ztCD6mBLXMLYvCvxNOW11sK07Umr8nSAIaGkGmAB+vJ4tuLQ9t6UVzTp6ChvE85b1K1x3xDKwOanjmQnk9C21TxjeWk7fzX+6xTKv1m13pZ3KrtH/MU9NRydfxvL77CVG0Jf2BSGvzVsKks3GRdXimuEAA/u4CV4Xl+vX9qRivTF3yEjDghh8NiV2HedWQnJa+BjUF1KtL9g80qbaGyeG2YlSzuTIE9MD7dUsn3RRfrpNqzFNngMqC3mNioG1QxZ3c6E2gKWPxqOROijSqzPFGX95sDxl5m0042HOX6OfeXBN6/hcvBIXx/OFw0GbOq6vqYfRXUqfBDFcK2qVye7dipRUkY5zFcBU+7hiVpUbX3wBHJ8KX3Ods7bFnmFIOar+UtDqPaaArg+3vTA0KEiaXpK9a0ym+7HJ8fBEgJJMhKyzUuHS9+TCM2LsHVy8vFkejsvEIyLlpTQlsh0vhtg5bvnxYHciGmWug7N3sEXjvHCz27flzH6l4096U4CqsdQJNJdsyvD6r9zZ1rnKgVVBLvRY+GjRaLER4nEpofo/v4wiIgcQydD0J0dmONDNdBibb0yRCT0Oy8WN33k09jyAAiXtsQDKxsiYMY4BrnqAAAA==',
  team: 'UklGRv4CAABXRUJQVlA4IPICAADQHACdASq0ALQAPj0ejEUiIaEQJRwgA8S0t3jAFMENXs54Hy+6an//eJhkk6wBTbCetJo8PWlVXE87/0ofb/0IhhP/iWHRIg28eDL/////DmQT40Tu6JzoU+j0Ov3bE/Aalq06JdqbGdjqDxuHbFZ3UlBs2cJaQUlp4ksCXAWBoKYZM7qSgeC32Xt5vBX/2w5KVyxreoWjRoKXmhjfgB+aaH+D9dBuUf//oa4biBEj++5ZTP4pDxkOdPlBQvDxwiCMt1ijln+/RJyX6EGc2WevjHhvPOtSBsZx6bS4kKoIRKcx+brYtuMRv5GPLefBAAD+783R//mCf+fP+/3m9iCf82kofKrx13HBcOhoyCe4Thbpawua8ZArzSSfxCr/9ZhxCvGC9gV0dmjnaVUGofvRylrK+f39WDLYwmTim4UJqMuFJqRK2FAxSrnxhM6ESC1EP3sx1eKP2QTZW1+vq/6Zrdzh8I77RtOVIdTAWw4m2ca5nJrPaPdZ8hsC1gZVESG+AwuwVIXXjyKR9wEkjBHbFbjgeg7QEMCI/eAKuJWoIO3kV9kv5/FkZB/RZ++iLqCuV+EF/XVjhzU4Pv82XfdOTJHlSTri5wSvF2/YMIJ0ASTq6hxYzC9RagiAubctjxXcY2LRWTmxnHnieDHxB8wd4hNktKJWRnF5XshyJWBY79HD4U1b+AHnyJCJHZsyhIhM+vLuinhebmrbpFOGgrNikWB6hcWUOtAwfwxc3NMDHtTL1Mg4hQJCnngfCE4EhZy+bQ3MfdNYyTUAAv7bR6qAFeMjErsnjlx0L8c+h5o0fmkYzdTUXydv8EjyAP4KCjY+SE2XntBXSs7WI9coSNbfrYI+POqyYtVwILpOd/pC1nEjonoOBoQZIs6yntUmrD64eK99YKsx28QSBE/YXWJIflK+1bxTEcqPNIr51yJQ6npKgC6E00lSPY/sglMwPhh6k9SodNypQANeq5GmtBGH7QG+L/asqz2s4nyqjPUqPMAA',
  technical: 'UklGRggEAABXRUJQVlA4IPwDAACwLQCdASq0ALQAPj0ei0SyLqKSypUtIAPEs4N8c8bwQCBhasM01U6+2h6MCv+WdBlpifa7+K2NAb/NnhpRiDH50TCtKwXMByL+X8otpYNKdRkudKPgjXQFgftKYpOnOTD9EZPsrMk9+WuS+ubA+Uam1GaSbysXWrcB7xnXSJTxIZBjiyZcmZ0consBysBjPtgyyc/5M9rqfYxGNvfotqDwL1HVHQHy2Jm4E2Dju7ajxxQdYkDPsv4QFQUIcsRM5RbXru6ci8crw4X82FZH2RucosoVXXHuMDOYxmCAyzlQ0TQ0CTkvCqTbFGfCt/127tGSP//QV6HBfgHVwLJOx8X4tQAvjimDvlnEm2N3vM9a46QLeRzKEXomH8fn14E34DrKBp57vL1jiLh6zfhOX9WxYOn9lRLaFvY/yyQQgKr4G+H4RGcohn2YHf5scKHRM2DdX/3yQSQx+oYtI/qCESFrPT8JYnazWSmqGl8B5owXQL/J8QpgAAD+/5I/C6nit4Sk1sCMQcmBASkHx3SK8Rr6ScE6gpvo5JaQZl7Uvxfaflpa1SGfDzH5QJfa2mj1VusR51HP64sLK3aG1o2QIKtlWjcAGq9gp1CxnsduzCmwBcXhiJnSZqMSuCGTrPPhrzsHSvNkEyrR1e5Z/8HQcB4H7GSJcqrq7k78bUALNmFtJZc6vL8oaziDxkjE1pEBjkikZMTspZ/MHQf20DcOlAMHz37ZDCgrOhhHi1behP/6gdlXeVL6/phDSAiugoLp5+GvGxHkQeKkvZbZQ6tGu6iBlP3UMJBvkiyddNUL7ZZzXNJDx5MIXvsezGVfxX/CnIU0pcJESXLEjZDVFMyzna46kHvkfeL/a0dizGgEVCUijAGhbYOuQyrdOYM/unVUz04uxOBUgMIpkmAS2RvMZ25kPqgiLBQ/s7U2gb95ivjYT+tskAzB/BOQuvwYvkmGF1G7HM2pzjXeO0hluqechtohsEPs6HM/bsfwPEjKYKfXufF0Man8slQTtqhCQHFa7kuDxJmFNVpvFPhTemrwrqTIlquywvFIuCfKpQA9A60HcM6keBlr60unZfQAcHtS37XIoGfgPF+TwwsJwk0iHhLExPDulJ1KQp1pP55r33fyiVmS9q8FhJEIdHBcy8s5dN6TcxgMB2ApV66IoAL1fh0tM0QI/AzCDvcf4WSF3GrWKECp7Elae1syCnnNqjdv8PkCzJkz9HOTIbqr9BiKojcgZrJd6aFvEjeMEi5EBYHVtrlZqxWXS13fEwCbnNOEhHcUbGsBX5rHNxfXvzS++5EhL4SeIxZJlND43nPzm58NCgrNN+gAKHqjn4TpXKMeat72nMnW2GssUoWJAAA=',
  upper: 'UklGRpgDAABXRUJQVlA4IIwDAABQJACdASq0ALQAPj0ai0UiMCQSKG2hAAPEs7dnQBS/UAmO66XN61xO3rYaAoKbu1qhHJb6/KKnmY///zAT/pIruypa9ffeuQw1AALOf//cVWpSIpVIe+48h5qum6jD9i1oh6c5PtwH636eZAffOWaX2WSB29NphxP8R2ixSK/vJPAzvSduGYtDdwdNVp6rH/Mhid/zQmdFByGL4CZsxChqGGKsnN6KcWBkNZYWccQHaMZ6JYWaX8/8u1UAOiHOdyhFAL/5vy3ZXQk/aOpxM0u+XVwC/xdXiyeWnmP2hL+X7HppzBw6j3yTxG9El/KtGJME4GWhhd2dUWKrWN1NQIMD4OeaKD735FqyIy49CR7Ndkr3wLEJcYGKSxlTlCoZWV1IEazpqV0/NQs4QAD+7xVX38VP/5Uz++P+HmxtwwtJ1KUxmO1EPhAApsWKLiUi+fCJ7YhuCHyLjKx72GMVJsjU+99LfjKg/u/dGJlnqfW69qCWV73en97Q1vIij9Yn4d7i0PIqVfFD8Qu9D3mSoH38pXQQ8xg37QlrLvZDk/xrV0s5EKXxZrMvu+Zo2VGCNvV0FZPiIONgh90+vtktML8TXkhq4cDAiTuzXF3P4gQMwxhZh/LgMJ9EIPICqnJ1XdTZf/8O/J7p4GKPkZ2jMTGb9SRHhMYusT+8Rv4OJKwkQJggk7oYZnvZCu/gQ4hO4GZ7Z8pJt8/e9HTAD+rUnlAEIpzeYG3DuReO/pW+EdbiaopoH/9flOxVRP5GhviWFDBBRXDqvEFhKm9LDXVXrQMbPoa4ou1Nyp5r/hDebtkxcmYjLB8Im1vOpH1rpxKJ36Jbif9BsOAkGMKm2MWTYm+9yMMLMahgP8J9bDseV9mnzFhECj4wp14Kf19rKcK23zY+K64rS+Y+EZIWSu6bIK51P2UagnFS5f6+mDR4m9jYTuup1sMK8uxEgrTwGBVAVjtvEg/R1u4hw7vAH5wgvN6snlzkk+oi7CWaG4dTPPFhyWUY+taX062FSwCMyyWe6bgWflZmitgaANALvEZ8IV0ZU3U/OL5IX2yvxDSeGgYGdto0fjfEIITHcrLzmzvGWNbq7cBZjlw6P0/NHu99kBEhZxYDS5CR7bJRq1B1MwUasEW6WIX3zNuoH5jOMulII7k0jzoRCQzJlBiKX8J3vsMuRavT9SzAU6Lqp2KrT8r75SNQy56ktoA3XMCAAA=='
};
const bgs = n => TH[n] ? 'data:image/webp;base64,' + TH[n] : `bg/${n}-s.webp`;
const bg = (n, sm) => `<img class="art" src="${sm ? bgs(n) : `bg/${n}.webp`}" alt="" decoding="${sm ? 'sync' : 'async'}">`;
// wide screens get a wide drawing of the same cover
const bgw = n => `<picture><source media="(min-width:900px)" srcset="bg/${n}-w.webp">${bg(n)}</picture>`;
const art = (s, sm) => bg(s.bg || ARTOF[s.type] || 'fitness', sm);
// pitch drawn to scale: 1 unit = 1 metre, goal line at 0, box line at 16.5
function pitch(x) {
  const R = RUNS[x.r], legs = x.all65 ? [[0, 65, 'Sprint 0–65m'], [65, 0, 'Walk back', 'e']] : R.legs, cones = x.all65 ? [65] : R.cones, n = legs.length, gap = Math.min(12, 46 / n), y0 = 13 + (46 - gap * (n - 1)) / 2 - (n > 4 ? 0 : 2);
  return `<svg class="pitch" viewBox="-2 -2 109 72" role="img" aria-label="Field diagram for ${esc(R.name)}: ${esc(legs.map(l => l[2]).filter(Boolean).join(', '))}"><defs><marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse"><path d="M0 0l6 3-6 3z" fill="context-stroke"/></marker></defs>
  <g fill="none" stroke="#f5f9f7" stroke-opacity=".38" stroke-width=".5"><path d="M0 0h105v68H0zM52.5 0v68M0 13.8h16.5v40.4H0M105 13.8H88.5v40.4H105"/><circle cx="52.5" cy="34" r="9.15"/></g>
  <path d="M16.5 3v62" stroke="#ffffff" stroke-width=".9"/><text x="18" y="5.6" font-size="3.9" fill="#ffffff">Start: box line</text>
  ${cones.map((c, i) => `<path d="M${16.5 + c} 7v54" stroke="#78f0d2" stroke-width=".3" stroke-dasharray="1 1.4"/><path d="M${14.7 + c} 62h3.6l-1.8-3.8z" fill="#78f0d2"/><text x="${16.5 + c}" y="66.4" font-size="3.9" fill="#78f0d2" text-anchor="middle">${c}m</text>`).join('')}
  ${legs.map(([a, b, t, s], i) => { const y = y0 + i * gap, c = s === 'e' ? '#a3a89a' : s === 'v' ? '#78f0d2' : '#fff'; return `<path d="M${16.5 + a} ${y}H${16.5 + b}" stroke="${c}" stroke-width="${s === 'e' ? .7 : 1}" ${s === 'e' ? 'stroke-dasharray="1.6 1.2"' : ''} marker-end="url(#ah)"/><circle cx="${16.5 + a}" cy="${y}" r="2.3" fill="${c}"/><text x="${16.5 + a}" y="${y + 1.3}" font-size="3.5" font-weight="700" text-anchor="middle" fill="#0c1010">${i + 1}</text>${t ? `<text x="${Math.min(16.5 + (a + b) / 2, 103 - t.length * .95)}" y="${y - 1.4}" font-size="3.8" text-anchor="middle" fill="${c}">${esc(t)}</text>` : ''}`; }).join('')}</svg>`;
}

/* ---------- view state ---------- */
const S = { tab: 'today', day: today(), wk: 0, lib: 'all', ov: null };
const act = (a, v = '') => `data-a="${a}" data-v="${esc(v)}"`;
const TABS = { today: 'Home', plan: 'Plan', library: 'Library' };
const fav = ref => !!G('fav_' + ref);
const lifts = s => s.blocks.flatMap(b => b.items).filter(x => x.k === 'lift');
const count = s => { const n = s.type === 'gym' ? lifts(s).length : s.blocks.at(-1)?.items.length || 0; return n && s.type === 'gym' ? n + ' exercises' : s.type === 'fitness' ? n + (n > 1 ? ' runs' : ' run') : ''; };
const clockT = t => new Date('2000-01-01T' + t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const meta = s => [s.at && clockT(s.at), s.time !== 'Any time' && s.time, count(s)].filter(Boolean).join(' • ');
const syncNote = () => ({ wait: 'Connecting...', ok: 'Synced to your account', off: '', slow: 'Can’t reach your saved data yet. Changes stay on this device until it connects.', err: 'Sync problem. Changes are saved on this device.' })[sync];
const weekNav = (mon, t) => `<div class="row wn"><b class="grow">${nice(mon, { month: 'long', year: 'numeric' })}</b>${monday(S.day) !== monday(t) || S.day !== t ? `<button class="link" ${act('day', t)}>Today</button>` : ''}<button class="ico" ${act('day', plus(S.day, -7))} aria-label="Previous week">${ic('l')}</button><button class="ico" ${act('day', plus(S.day, 7))} aria-label="Next week">${ic('r')}</button></div>`;
const wkOf = d => { const p = prog(), i = p ? diff(d, p.start) : -1; return i >= 0 && i < 42 ? Math.floor(i / 7) : -1; };

const est = s => { const x = s.blocks.at(-1)?.items; return s.est || (s.time !== 'Any time' && s.time) || (s.type === 'fitness' && x?.length === 1 && x[0].clock) || ''; };
const card = s => { const dn = done(s.key); return `<div class="card">${bgw(s.bg || ARTOF[s.type] || 'fitness')}<button class="hit" ${act(dn ? 'open' : 'start', s.key)} aria-label="${dn ? 'View results for' : 'Start'} ${esc(s.title)}"></button><div class="cardt"><span class="pri day">${nice(s.date, { weekday: 'long' })}</span>${dn ? `<span class="pri dn">${ic('done')} Completed</span>` : ''}</div><div class="cardb"><h2>${esc(s.title)}</h2><div class="cf"><p>${esc([s.at && clockT(s.at), est(s), TYPES[s.type]].filter(Boolean).join(' • '))}</p><button class="ico dark" ${act('menu', s.key)} aria-label="Options for ${esc(s.title)}">${ic('dots')}</button></div></div></div>`; };
function weekCard(wk) {
  const a = plus(prog().start, wk * 7), ses = [...Array(7)].flatMap((_, k) => on(plus(a, k))), dn = ses.filter(s => done(s.key)).length;
  return `<section class="panel"><div class="kv"><h3>Week ${wk + 1} of 6</h3></div><div class="bar" role="img" aria-label="${dn} of ${ses.length} sessions done"><i style="width:${ses.length ? dn / ses.length * 100 : 0}%"></i></div><small><b>${dn}</b> of ${ses.length} sessions done</small></section>`;
}
// one ring part per workout, first part centred at the top; lit once that workout is done
const ring = l => { const n = l.length, C = 2 * Math.PI * 20, gap = n > 1 ? Math.min(7, C / n * .3) : 0; return [...l].sort((a, b) => done(b.key) - done(a.key)).map((s, i) => `<circle cx="22" cy="22" r="20" class="${done(s.key) ? 'on' : ''}" stroke-dasharray="${(C / n - gap).toFixed(2)} ${(C - C / n + gap).toFixed(2)}" transform="rotate(${(-90 - 180 / n + 360 / n * i + gap / C * 180).toFixed(2)} 22 22)"/>`).join(''); };
const dayMark = (d, list) => { const l = on(d), past = d <= today(); return `<i class="wd">${past && !list ? `<svg viewBox="0 0 44 44" aria-hidden="true">${ring(l)}</svg>` : ''}${past && l.length && l.every(s => done(s.key)) ? `<em>${ic('ok')}</em>` : pd(d).getDate()}</i>`; };
const strip = mon => `<div class="strip" role="group" aria-label="This week">${DAY.map((n, k) => { const d = plus(mon, k), l = on(d); return `<button ${act('goday', d)} class="${d === today() ? 'now' : ''}" ${d === today() ? 'aria-current="date"' : ''} aria-label="${nice(d)}, ${l.filter(s => done(s.key)).length} of ${l.length} workouts done"><span>${n}</span>${dayMark(d)}</button>`; }).join('')}</div>`;
const dayRow = (d, rows) => `<div class="pday ${d === today() ? 'now' : ''}" id="d-${d}"><div class="pd"><span>${DAY[dow(d)]}</span>${dayMark(d, 1)}</div><div class="stackc" style="gap:8px">${rows}</div></div>`;
function upNext(t) { const p = prog(), out = []; let n = 0; for (let k = 1; k < (p && p.start > t ? diff(p.start, t) + 15 : 22) && n < 4; k++) { const d = plus(t, k), l = on(d).filter(s => !done(s.key)); if (l.length) { out.push([d, l]); n += l.length; } } return out; }
function vToday() {
  const p = prog(), t = today(), list = on(t), wk = wkOf(t), next = upNext(t), i = p ? diff(t, p.start) : 0;
  let body;
  if (!p && !list.length) body = `<div class="car"><div class="card">${bgw('off')}<div class="cardt"><span class="pri day">6 weeks</span></div><div class="cardb"><h2>Off season</h2><p>Gym and runs, planned day by day. Pick a start date and your schedule fills in.</p><div class="row"><button class="btn alt grow" ${act('tab', 'program')}>Preview</button><button class="btn grow" ${act('live')}>Start</button></div></div></div></div>`;
  else if (!list.length) body = `<div class="drop">${p && i < 0 ? `Nothing today. Off season starts ${nice(p.start)}.` : 'Nothing today'}</div>`;
  else body = `<div class="car" id="car" tabindex="0" role="group" aria-label="Today’s workouts">${list.map(card).join('')}</div>`;
  return `${strip(monday(t))}<h1 class="vh">Today</h1><div class="home"><section>${body}</section>${next.length ? `<section><h2 class="lh">Up next</h2>${next.map(([d, l]) => dayRow(d, l.map(s => prow(s)).join(''))).join('')}</section>` : ''}${p && wk >= 0 ? weekCard(wk) : ''}</div>`;
}
// white workout icons, supplied by the user: list thumbnails only, never on the cards
const TI = {
  ball: ['-2 -2 24 24', '<path d="M11.6797 18.5742L12.7734 14.9023L11.9531 13.7695H8.00781L7.1875 14.9023L8.28125 18.5742C8.82812 18.6914 9.41406 18.7695 10 18.7695C10.5859 18.7695 11.1328 18.6914 11.6797 18.5742ZM13.125 18.1836C14.5703 17.5977 15.8203 16.6992 16.7969 15.4883L13.9453 15.4492L13.125 18.1836ZM17.6172 14.2773C18.1641 13.3008 18.5547 12.207 18.6719 11.0352L15.5469 8.84766L14.1797 9.27734L14.1406 9.43359L13.0078 12.9102L12.9688 13.0273L13.7891 14.1992L17.6172 14.2773ZM18.7109 9.55078C18.6328 7.94922 18.125 6.46484 17.3438 5.21484L16.3672 7.91016L18.7109 9.55078ZM16.4062 4.04297C15.625 3.22266 14.6875 2.51953 13.6328 2.05078L10.625 4.35547V5.80078L10.7031 5.87891L13.6719 8.02734L13.7891 8.10547L15.1562 7.67578L16.4062 4.04297ZM12.2656 1.54297C11.5234 1.34766 10.7812 1.23047 10 1.23047C9.17969 1.23047 8.4375 1.34766 7.69531 1.54297L10 3.26172L12.2656 1.54297ZM6.32812 2.05078C5.27344 2.51953 4.33594 3.22266 3.55469 4.04297L4.84375 7.67578L6.17188 8.10547L6.28906 8.02734L9.25781 5.87891L9.375 5.80078V4.35547L6.32812 2.05078ZM2.65625 5.21484C1.83594 6.46484 1.32812 7.94922 1.25 9.55078L3.59375 7.91016L2.65625 5.21484ZM1.28906 11.0352C1.44531 12.207 1.79688 13.3008 2.34375 14.2773L6.17188 14.1992L6.99219 13.0273L6.95312 12.9102L5.82031 9.43359L5.78125 9.27734L4.45312 8.84766L1.28906 11.0352ZM3.16406 15.4883C4.14062 16.6992 5.39062 17.5977 6.83594 18.1836L6.01562 15.4492L3.20312 15.4883H3.16406ZM0 9.98047C0 6.42578 1.875 3.14453 5 1.34766C8.08594 -0.449219 11.875 -0.449219 15 1.34766C18.0859 3.14453 20 6.42578 20 9.98047C20 13.5742 18.0859 16.8555 15 18.6523C11.875 20.4492 8.08594 20.4492 5 18.6523C1.875 16.8555 0 13.5742 0 9.98047ZM8.16406 12.5195H11.8359L12.9688 9.04297L10 6.85547L6.99219 9.04297L8.16406 12.5195Z"/>'],
  snooze: ['-3 -2 24 24', '<path d="M6.25 0H12.5V1.25L12.2656 1.40625L8.16406 5H12.5V6.25H6.25V5.03906L6.44531 4.84375L10.5469 1.25H6.25V0ZM0 8.75H8.75V9.92188L8.59375 10.0781L1.64062 18.75H8.75V20H0V18.8672L0.117188 18.6719L7.07031 10H0V8.75ZM17.5 8.75V9.96094L17.3438 10.1172L12.9688 15H17.5V16.25H11.25V15.0781L11.4062 14.9219L15.7422 10H11.25V8.75H17.5Z"/>'],
  dumbbell: ['-1.5 -5.25 28 28', '<path d="M8.75 1.25H6.25V16.25H8.75V1.25ZM5 15H1.25V9.375H0V8.125H1.25V2.5H5V0H10V8.125H15V0H20V2.5H23.75V8.125H25V9.375H23.75V15H20V17.5H15V9.375H10V17.5H5V15ZM20 3.75V13.75H22.5V3.75H20ZM18.75 1.25H16.25V16.25H18.75V1.25ZM5 13.75V3.75H2.5V13.75H5Z"/>'],
  run: ['-2 -2 24 24', '<path d="M14.6875 3.125C15.1953 3.125 15.625 2.73438 15.625 2.1875C15.625 1.67969 15.1953 1.25 14.6875 1.25C14.1406 1.25 13.75 1.67969 13.75 2.1875C13.75 2.73438 14.1406 3.125 14.6875 3.125ZM14.6875 0C15.4688 0 16.1719 0.429688 16.5625 1.09375C16.9531 1.79688 16.9531 2.61719 16.5625 3.28125C16.1719 3.98438 15.4688 4.375 14.6875 4.375C13.8672 4.375 13.1641 3.98438 12.7734 3.28125C12.3828 2.61719 12.3828 1.79688 12.7734 1.09375C13.1641 0.429688 13.8672 0 14.6875 0ZM8.47656 4.375H10.7031L10.7812 4.41406L15.1562 5.66406L15.4688 5.74219L15.5859 6.09375L16.7188 10H20V11.25H15.7422L15.625 10.8203L14.8438 8.04688L13.3984 12.4219C13.3984 12.4219 13.3594 12.4219 13.3594 12.4609L15.2734 13.5547L15.7422 13.7891L15.5859 14.2969L13.5547 20H12.2266L14.2188 14.375L10.5859 12.3047C9.80469 11.875 9.41406 10.9375 9.72656 10.0781L11.1328 5.82031L10.5078 5.625H8.98438L6.67969 7.96875L5.78125 7.07031L8.47656 4.375ZM12.3438 6.17188L10.8984 10.4688C10.8203 10.7812 10.9375 11.0938 11.1719 11.2109L12.2656 11.8359L13.9844 6.64062L12.3438 6.17188ZM8.82812 12.3047C9.02344 12.6953 9.375 13.0078 9.76562 13.2812L8.67188 15.8984L8.51562 16.25H3.75V15H7.69531L8.82812 12.3047ZM6.25 3.75V5H0V3.75H6.25ZM0 6.25H3.75V7.5H0V6.25ZM6.25 8.75V10H0V8.75H6.25Z"/>'],
};
const TIOF = { skill: 'ball', recovery: 'snooze', gym: 'dumbbell', fitness: 'run', offfeet: 'run', activation: 'run' };
const tico = s => { const i = TI[TIOF[s.type]]; return i ? `<svg class="ti" viewBox="${i[0]}" aria-hidden="true">${i[1]}</svg>` : ''; };
const thumb = s => `<span class="th">${art(s, 1)}${tico(s)}</span>`;
const prow = (s, lead) => { const dn = done(s.key), m = [lead, s.at && clockT(s.at), s.time !== 'Any time' && s.time].filter(Boolean); return `<div class="prow ${dn ? 'fin' : ''}">${thumb(s)}<button class="hit" ${act('open', s.key)} aria-label="Open ${esc(s.title)}${dn ? ', completed' : ''}"></button><div class="grow">${m.length ? `<small class="${lead ? 'ld' : ''}">${esc(m.join(' • '))}</small>` : ''}<b class="wt">${esc(s.title)}</b><small>${esc([TYPES[s.type], count(s)].filter(Boolean).join(' • '))}</small></div><button class="ico" ${act('menu', s.key)} aria-label="Options for ${esc(s.title)}">${ic('dots')}</button></div>`; };
const planRow = d => dayRow(d, on(d).map(s => prow(s)).join('') || `<button class="drop" ${act('formon', d)}>Nothing planned. Tap to add.</button>`);
const planDays = w => DAY.map((n, k) => planRow(plus(prog().start, w * 7 + k))).join('');
const weekPane = rows => `<div class="wkv"><div class="wkp">${rows}</div></div>`;
// nearest day inside the active program, so a scheduled program opens on week 1 and a finished one on week 6
const inProg = d => { const p = prog(); if (!p) return d; const end = plus(p.start, 41); return d < p.start ? p.start : d > end ? end : d; };
// the program's own workouts, wherever they were moved to. Removed ones, recovery hidden by another workout and sessions the user added don't count.
function progStats(p) {
  const mv = Object.fromEntries(all('mv_')), days = {}; let n = 0, dn = 0;
  for (let i = 0; i < 42; i++) for (const s of planDay(Math.floor(i / 7), i % 7)) {
    const key = progKey(p, s.ref), to = mv[key]?.to; if (to === 'bench') continue;
    const d = to || plus(p.start, i); if (!(days[d] ||= on(d)).some(x => x.key === key)) continue;
    n++; if (done(key)) dn++;
  }
  return { n, dn, pct: !dn ? 0 : dn === n ? 100 : Math.min(99, Math.max(1, Math.round(dn / n * 100))) };
}
const gauge = ({ n, dn, pct }) => { const arc = 'M10 100a90 90 0 0 1 180 0'; return `<div class="gauge" role="img" aria-label="${pct}% complete, ${dn} of ${n} workouts done" style="--fade:${Math.min(70, pct * 1.8 * .7).toFixed(1)}deg"><i class="garc"></i><i class="garc rim"></i><svg viewBox="0 0 200 110" aria-hidden="true">${pct ? `<path d="${arc}" pathlength="100" stroke-dasharray="${pct} 200"/>` : ''}</svg><div><b>${pct}%</b><span>Complete</span></div></div>`; };
const progTags = p => `<span class="pri day">6 weeks</span>${p ? `<span class="pri dn">${today() < p.start ? 'Scheduled' : today() > plus(p.start, 41) ? 'Finished' : 'Live now'}</span>` : ''}`;
// Plan: the active program's dashboard. S.cal shows the plain calendar week instead, for a day outside the program.
function vPlan() {
  const p = prog(); if (!p || S.cal) return vWeek();
  const w = wkOf(inProg(S.day)), cur = wkOf(today()), day = d => nice(d, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  return `<div class="narrow"><div class="phero pdash"><div class="phbg">${bgw('off')}</div><div class="pht"><div class="tags">${progTags(p)}</div>${progSet()}</div>${gauge(progStats(p))}<h1>Off season</h1><dl><div><dt>Start</dt><dd>${day(p.start)}</dd></div><div><dt>End</dt><dd>${day(plus(p.start, 41))}</dd></div></dl></div>
  <div class="chips wks" role="group" aria-label="Week">${[...Array(WEEKS).keys()].map(k => `<button ${act('day', k === cur ? today() : plus(p.start, k * 7))} aria-pressed="${k === w}">Week ${k + 1}</button>`).join('')}</div>
  ${weekPane(planDays(w))}</div>`;
}
function vWeek() {
  const mon = monday(S.day), t = today(), wk = wkOf(S.day), p = prog();
  return `<div class="narrow">${p ? `<button class="link back" ${act('tab', 'plan')}>${ic('l')}Off season</button>` : ''}<div class="row"><h1 class="grow">Weekly plan</h1>${wk >= 0 ? `<span class="tag">Week ${wk + 1} of 6</span>` : ''}</div>${weekNav(mon, t)}
  ${DAY.map((n, k) => planRow(plus(mon, k))).join('')}</div>`;
}
// Library card for any program: labels sit above the title; a running program gets its settings button top right
const progCard = ({ art, open, tags, title, text, foot = '', live, cls = '' }) => `<div class="card ${cls}">${bg(art)}${open ? `<button class="hit" ${act('tab', open)} aria-label="Open ${title}"></button>` : ''}<div class="cardt"><span class="grow"></span>${live ? progSet() : ''}</div><div class="cardb"><div class="tags">${tags}</div><h2>${title}</h2><p>${text}</p>${foot}</div></div>`;
const progSet = () => `<button class="ico dark" ${act('progset')} aria-label="Program settings">${ic('tune')}</button>`;
// open = the card in the Library. Without it, the header of the program page: full width, rounded at the top, fading into the page.
function offCard(open) {
  const p = prog(), end = p && plus(p.start, 41);
  const tags = progTags(p);
  const text = p ? `${nice(p.start)} to ${nice(end, { month: 'short', day: 'numeric', year: 'numeric' })}` : '16 gym sessions • 15 run days';
  const foot = p ? '' : `<div class="row"><button class="btn grow" ${act('live')}>Start</button></div>`;
  if (open) return progCard({ art: 'off', open: 'program', tags, title: 'Off season', text, foot, live: !!p });
  return `<div class="phero"><div class="phbg">${bgw('off')}</div><div class="pht"><button class="link back" ${act('tab', 'library')}>${ic('l')}Library</button>${p ? progSet() : ''}</div><div class="tags">${tags}</div><h1>Off season</h1><p>${text}</p>${foot}</div>`;
}
const inCard = () => progCard({ art: 'in', cls: 'soon', tags: '<span class="pri day">Coming soon</span>', title: 'In season', text: 'This program will show up here when it is ready.', foot: '<div class="row"><button class="btn alt grow" disabled>Coming soon</button></div>' });
const progDays = w => { const p = prog(); return DAY.map((n, d) => { const date = p && plus(p.start, w * 7 + d); return `<div class="pday ${date === today() ? 'now' : ''}"><div class="pd"><span>${p ? DAY[dow(date)] : n}</span>${p ? dayMark(date, 1) : ''}</div><div class="stackc" style="gap:8px">${planDay(w, d).map(s => { const k = p ? progKey(p, s.ref) : 'pre-' + s.ref, mv = G('mv_' + k); return `<div class="prow ${p && done(k) ? 'fin' : ''}">${thumb(s)}<button class="hit" ${act('open', k)} aria-label="Open ${esc(s.title)}${p && done(k) ? ', completed' : ''}"></button><div class="grow"><small>${esc([s.time, mv && (mv.to === 'bench' ? 'Removed' : 'Moved to ' + nice(mv.to))].filter(Boolean).join(' • '))}</small><b class="wt">${esc(s.title)}</b><small>${esc([TYPES[s.type], count(s)].filter(Boolean).join(' • '))}</small></div></div>`; }).join('')}</div></div>`; }).join(''); };
function vProgram() {
  const p = prog(), w = S.wk;
  return `<div class="narrow">${offCard()}<div class="chips wks" role="group" aria-label="Week">${[...Array(WEEKS).keys()].map(k => `<button ${act('wk', k)} aria-pressed="${k === w}">Week ${k + 1}</button>`).join('')}</div>
  
  ${weekPane(progDays(w))}</div>`;
}
const lrow = (ref, s, a = 'open', v = 'pre-' + ref) => `<div class="prow">${thumb(s)}<button class="hit" ${act(a, v)} aria-label="${esc(s.title)}"></button><div class="grow"><small>${esc([TYPES[s.type], s.time].filter(Boolean).join(' • '))}</small><b class="wt">${esc(s.title)}</b><small>${esc(count(s))}</small></div><button class="ico ${fav(ref) ? 'acc fill' : ''}" ${act('fav', ref)} aria-pressed="${fav(ref)}" aria-label="Favorite ${esc(s.title)}">${ic('heart')}</button></div>`;
const favList = () => all('fav_').map(([r]) => [r, tpl(r)]).filter(x => x[1]);
function vLibrary() {
  const ks = ['all', 'favs', 'gym', 'fitness', 'activation', 'mobility', 'recovery', 'skill'], l = S.lib === 'favs' ? favList() : Object.entries(LIB).filter(([, s]) => S.lib === 'all' || s.type === S.lib || (S.lib === 'skill' && s.type === 'offfeet'));
  return `<h1 class="vh">Library</h1><h2 class="lh">Programs</h2><div class="car progs" id="pc" tabindex="0" role="group" aria-label="Programs">${offCard(1)}${inCard()}</div><h2 class="lh" style="margin-top:48px">Workouts</h2><div class="chips" role="group" aria-label="Type">${ks.map(k => `<button ${act('lib', k)} aria-pressed="${k === S.lib}">${k === 'all' ? 'All' : k === 'favs' ? 'Favorites' : TYPES[k]}</button>`).join('')}</div>
  <div class="grid">${l.map(([k, s]) => lrow(k, s)).join('') || '<div class="drop">Tap the heart on a workout to save it here</div>'}</div>`;
}
function vProgress() {
  const L = doneLogs(), p = prog(), mins = L.reduce((t, [, l]) => t + (l.mins || 0), 0), wks = new Set(L.map(([, l]) => monday(l.d))).size;
  const seen = {}; for (const [, l] of [...L].reverse()) for (const e in l.x || {}) for (const s of l.x[e].sets || []) if (s.ok && s.w) { const w = conv(s.w, l.unit); (seen[e] ||= { f: w, m: w, l: w }).m = Math.max(seen[e].m, w); seen[e].l = w; }
  const nm = Object.fromEntries([...GYM_A, ...GYM_B, ...CIRCUIT, ...UBC.flatMap(b => b.items)].map(x => [x.id, x.name])), u = cfg().unit;
  return `<h1>Journal</h1><div class="stat2"><div><b>${L.length}</b><span>Sessions done</span></div><div><b>${mins >= 60 ? Math.floor(mins / 60) + 'h ' + mins % 60 + 'm' : mins + ' min'}</b><span>Time trained</span></div><div><b>${wks}</b><span>Active weeks</span></div></div>
  <div class="cols"><div class="stackc" style="gap:20px"><section class="panel"><h3 class="lh3">Lifts</h3>${Object.keys(seen).length ? `<table><thead><tr><th>Exercise</th><th>First</th><th>Latest</th><th>Best</th></tr></thead><tbody>${Object.entries(seen).map(([e, s]) => `<tr><td>${esc(nm[e] || e)}</td><td>${fmtW(s.f)}</td><td>${fmtW(s.l)}</td><td class="acc"><b>${fmtW(s.m)} ${u}</b></td></tr>`).join('')}</tbody></table>` : '<p class="dim">Log weights in a gym session and your lifts show here.</p>'}</section>
</div>
  <section class="stackc" style="gap:8px"><h3 style="margin-bottom:8px">Completed workouts</h3>${L.slice(0, 60).map(([k, l]) => `<div class="prow">${thumb(find(k) || { type: l.ty })}<button class="hit" ${act('open', k)} aria-label="Open ${esc(nm2(l.ti))}"></button><div class="grow"><small><span class="acc">${ic('done')} ${nice(l.d)}</span></small><b class="wt">${esc(nm2(l.ti))}</b><small>${[l.mins && l.mins + ' min', l.rpe && 'effort ' + l.rpe + '/10'].filter(Boolean).join(' • ') || TYPES[l.ty]}</small></div></div>`).join('') || '<div class="drop">Finished workouts are listed here</div>'}</section></div>`;
}
// temporary app name, shown beside the logo on every page
const APP_NAME = 'LVL';
const LOGO = '<svg class="logo" viewBox="0 0 578 605" aria-hidden="true"><path fill="currentColor" d="M565.736 114.395C573.166 117.511 578 124.781 578 132.838V262.312C578 273.357 569.046 282.312 558 282.312H459.964C438.128 282.312 432.093 312.312 452.23 320.756L565.734 368.349C573.165 371.465 578 378.735 578 386.793V584.312C578 595.357 569.046 604.312 558 604.312H20C8.95429 604.312 0 595.357 0 584.312V386.793C0 378.735 4.83534 371.465 12.2662 368.349L125.77 320.756C145.907 312.312 139.872 282.312 118.036 282.312H20C8.9543 282.312 0 273.357 0 262.312V132.838C0 124.781 4.83415 117.511 12.2636 114.395L281.264 1.55671C286.212 -0.519136 291.788 -0.519127 296.736 1.55672L565.736 114.395Z"/></svg>';
// days in a row with at least one finished session; today only counts once something is done, and doesn't break the run before that
function streak() { const d = new Set(doneLogs().map(([, l]) => l.d)); let t = today(), n = 0; if (!d.has(t)) t = plus(t, -1); while (d.has(t)) { n++; t = plus(t, -1); } return n; }
const face = () => { const p = G('me')?.img; return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p || '') ? p : ''; };
// default photo: first and last initials in bold black on the brand colour
const initialsAvatar = (f, l) => { const t = ((f || '').trim()[0] || '') + ((l || '').trim()[0] || ''); return t ? `<svg class="av" viewBox="0 0 40 40" aria-hidden="true"><path fill="#78f0d2" d="M0 0h40v40H0z"/><text x="20" y="20.500" text-anchor="middle" dominant-baseline="central" font-family="Archivo,system-ui,sans-serif" font-weight="900" font-size="${t.length > 1 ? 15 : 18}" fill="#000">${esc(t.toUpperCase())}</text></svg>` : ''; };
window.initialsAvatar = initialsAvatar;
const avatar = () => { if (face()) return `<img class="av" src="${face()}" alt="">`; const pr = lsGet('tm-profile') || {}; return initialsAvatar(pr.firstName, pr.lastName) || '<svg class="av" viewBox="0 0 40 40" aria-hidden="true"><path fill="#2f3838" d="M0 0h40v40H0z"/><circle cx="20" cy="15.500" r="6.500" fill="#e6ecea"/><path fill="#e6ecea" d="M6 40c0-9 6-14.500 14-14.500S34 31 34 40z"/></svg>'; };
// a photo chosen during sign-up is handed over through tm-face
window.appFace = () => { const f = lsGet('tm-face'); if (!f) return; lsSet('tm-face', null); try { localStorage.removeItem('tm-face'); } catch { } if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f)) { put('me', { ...(G('me') || {}), img: f }); draw(); } };
window.appRefresh = () => draw();
async function setFace(file) {
  try { const b = await createImageBitmap(file), n = Math.min(b.width, b.height), c = document.createElement('canvas'); c.width = c.height = 192; c.getContext('2d').drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, 192, 192); put('me', { img: c.toDataURL('image/jpeg', .82) }); draw(); toast('Photo saved'); }
  catch { toast('That file could not be read as a photo'); }
}
// logo, streak and profile, shown above every page and above an open workout
const topBar = () => `<div class="top"><button class="lock" ${act('tabx', 'today')} aria-label="${APP_NAME}. Go to home">${LOGO}<b>${APP_NAME}</b></button><span class="grow"></span><button class="stk" ${act('tabx', 'progress')} aria-label="${streak()} day streak. Open your results">${streak()}${ic('bolt')}</button><button class="avb" ${act('settings')} aria-label="Profile and settings">${avatar()}</button></div>`;
function drawMain() {
  const m = $('#main'), y = m.dataset.t === S.tab ? m.scrollTop : 0, cx = $('#car')?.scrollLeft, sx = m.dataset.t === S.tab ? ['#pc', '.chips'].map(q => [q, $('#main ' + q)?.scrollLeft]) : []; m.dataset.t = S.tab;
  const hero = $('#main .phbg');

  m.innerHTML = `<div class="wrap">${topBar()}${sync === 'ok' || sync === 'wait' || sync === 'off' ? '' : `<p class="note">${syncNote()}</p>`}${({ today: vToday, plan: vPlan, program: vProgram, library: vLibrary, progress: vProgress })[S.tab]()}</div>`;
  const hero2 = $('#main .phbg'); if (hero && hero2?.innerHTML === hero.innerHTML) hero2.replaceWith(hero); // same cover: keep the loaded one, a new one would flash
  m.scrollTop = y; for (const [q, x] of sx) if (x) $('#main ' + q).scrollLeft = x;
  const wc = S.tab === 'plan' && $('#main .chips [aria-pressed=true]'); if (wc) { const b = wc.parentNode, x = wc.offsetLeft - b.offsetLeft; if (x < b.scrollLeft || x + wc.offsetWidth > b.scrollLeft + b.clientWidth) b.scrollLeft = x - (b.clientWidth - wc.offsetWidth) / 2; }
  const c = $('#car'); if (c) { if (cx != null) c.scrollLeft = cx; else { const i = on(today()).findIndex(s => !done(s.key)); if (i > 0) c.scrollLeft = c.children[i].offsetLeft - c.children[0].offsetLeft; } }
  $('#nav').innerHTML = `<div class="pill">${Object.entries(TABS).map(([k, n]) => `<button ${act('tab', k)} ${k === (S.tab === 'program' ? 'library' : S.tab) ? 'aria-current="page"' : ''}>${ic(k)}<span>${n}</span></button>`).join('')}</div>`;
}

// Week tabs swap only the list of days, so the header stays put: the old week slides out while the new one slides in from the side it sits on.
function slideWeek(w, rows) {
  const v = $('#main .wkv'), tabs = [...document.querySelectorAll('#main .wks button')], from = tabs.findIndex(b => b.getAttribute('aria-pressed') === 'true');
  if (!v || from < 0) return drawMain();
  if (w === from) return;
  const t = tabs[w], bar = t.parentNode, o = { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' }, x0 = t.getBoundingClientRect().left;
  tabs.forEach((b, i) => { b.setAttribute('aria-pressed', i === w); b.getAnimations().forEach(a => a instanceof CSSTransition || a.cancel()); });
  // the row jumps to its new place, then the tabs glide there on the same clock and easing as the weeks below (a browser smooth scroll has its own speed)
  bar.scrollLeft = t.offsetLeft - bar.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2;
  const dx = x0 - t.getBoundingClientRect().left;
  if (dx && !STILL()) tabs.forEach(b => b.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], o));
  while (v.children.length > 1) v.firstChild.remove(); // a slide still running: drop the week that was leaving
  const old = v.firstChild, nw = document.createElement('div'); nw.className = 'wkp'; nw.innerHTML = rows; old.getAnimations().forEach(a => a.cancel());
  if (STILL()) return old.replaceWith(nw);
  v.style.minHeight = old.offsetHeight + 'px'; old.classList.add('out'); old.inert = true; v.append(nw);
  const side = d => `translateX(calc(${d * 100}% + ${d * 32}px))`, d = w > from ? 1 : -1;
  old.animate([{ transform: 'none' }, { transform: side(-d) }], { ...o, fill: 'forwards' });
  nw.animate([{ transform: side(d) }, { transform: 'none' }], o).onfinish = () => { old.remove(); v.style.minHeight = ''; };
}

/* ---------- sheets ---------- */
const sheet = h => `<div class="sheet" role="dialog" aria-modal="true"><button class="ico x" ${act('close')} aria-label="Close">${ic('x')}</button>${h}</div>`;
const repT = x => x.reps.length > 1 ? `${x.reps[0]}–${x.reps.at(-1)}` : x.reps[0];
const runDose = x => `${repT(x)} ${RUNS[x.r].seq ? 'sequences' : x.reps.at(-1) === 1 ? 'rep' : 'reps'} × ${x.sets} set${x.sets > 1 ? 's' : ''}`;
const chip = t => t ? `<span class="chip">${esc(t)}</span>` : '';
// "3x" ahead of the name when there is more than one set, then the equipment tag and the reps for every set
const exName = x => `<b>${x.sets > 1 ? `<em>${x.sets}x</em> ` : ''}${esc(x.name)}</b>`;
const repsT = x => { const per = /\/(\w+)/.exec(x.unit || ''), n = x.k === 'run' ? repT(x) : x.kind === 'h' ? x.reps + 's' : x.reps; return `${x.kind === 'h' ? 'Hold' : 'Reps'} ${Array(x.sets).fill(n).join(', ')}${per ? ' per ' + per[1] : / each$/.test(x.unit || '') ? ' each' : ''}`; };
const exSub = x => { const desc = x.k === 'run' && RUNS[x.r].desc, t = x.k === 'lift' ? repsT(x) : x.k === 'task' ? x.tip : desc ? (x.sets > 1 && x.reps.at(-1) > 1 ? repsT(x) : '') : [RUNS[x.r].seq ? runDose(x) : repsT(x), x.clock].filter(Boolean).join(' • '), tag = x.k === 'lift' ? GEAR[x.id] : x.k === 'run' && !desc ? 'Run ' + x.r : ''; return tag || t ? `<span class="exs">${tag ? `<span class="tag">${esc(tag)}</span>` : ''}${t ? `<small>${esc(t)}</small>` : ''}</span>` : ''; };
const exRow = x => `<div class="er">${exName(x)}${exSub(x)}${x.k === 'run' && RUNS[x.r].desc ? `<small>${esc(RUNS[x.r].desc)}</small>` : ''}</div>`;
// time shown under the workout title: stated first, then worked out from its runs or sets (rest plus about 45s of work), then typical for the type
const timeOf = s => {
  const stated = s.time !== 'Any time' && s.time || s.est; if (stated) return stated;
  const its = itemsOf(s), runs = its.filter(x => x.k === 'run'), ls = lifts(s);
  if (runs.length === 1 && runs[0].clock) return runs[0].clock;
  const m = runs.length && runs.every(x => RUNS[x.r].mins) ? runs.reduce((t, x) => t + RUNS[x.r].mins, 0) : ls.length ? Math.round(ls.reduce((t, x) => t + x.sets * (x.rest + 45), 0) / 300) * 5 : TYPE_MINS[s.type];
  return m ? `~${m} min` : '';
};
// what a workout needs, from the gear of its lifts; bodyweight is only named when there is nothing else
const gearOf = s => { const g = [...new Set(lifts(s).map(x => GEAR[x.id]).filter(Boolean))], k = g.filter(x => x !== 'Bodyweight'); return (k.length ? k : g).join(' • ') || (s.date ? TYPES[s.type] : ''); };
function oPreview({ key }) {
  const s = find(key), l = log(key); if (!s && !l) return sheet('<h2>Session not found</h2>');
  if (!s) return sheet(`<h2 style="padding-right:50px">${esc(nm2(l.ti))}</h2><p>${nice(l.d)}</p>${summary(l)}`);
  const tm = timeOf(s), pre = key.startsWith('pre-'), dn = l?.st === 'done', n = s.type === 'gym' ? lifts(s).length : s.blocks.at(-1)?.items.length, sets = s.type === 'gym' && n ? lifts(s).reduce((t, x) => t + x.sets, 0) : 0;
  const btn = (i, t, a, v, on) => `<button class="${on ? 'acc fill' : ''}" ${act(a, v)}><i class="ci">${ic(i)}</i><span>${t}</span></button>`;
  const meta = [...(s.date ? [nice(s.date, { weekday: 'long' }), nice(s.date, { month: 'short', day: 'numeric', year: 'numeric' })] : [TYPES[s.type]]), tm].filter(Boolean).join(' • '), gear = gearOf(s);
  return `<div class="det" role="dialog" aria-modal="true" aria-label="${esc(s.title)}"><div class="dtop"><button class="ico" ${act('close')} aria-label="Close">${ic('x')}</button><button class="ico" ${act('settings')} aria-label="Settings">${ic('tune')}</button></div><div class="plb">
  <div class="dfull"><div class="phbg" style="background:url(${bgs(s.bg || ARTOF[s.type] || 'fitness')}) center/cover">${art(s)}</div>${dn ? '<div class="tags"><span class="pri dn">Completed</span></div>' : ''}<p>${esc(meta)}</p><h1>${esc(s.title)}</h1>${gear ? `<b>${esc(gear)}</b>` : ''}
  <div class="acts">${s.ref ? btn('heart', fav(s.ref) ? 'Saved' : 'Save', 'fav', s.ref, fav(s.ref)) : ''}${pre ? btn('plan', 'Schedule', 'addref', s.ref) : btn('plan', 'Move', 'moveask', key) + btn('swap', 'Swap', 'swap', key) + btn('ok', dn ? 'Results' : 'Mark done', 'finish', key, dn)}</div></div>
  ${n ? `<div class="stat2">${sets ? `<div><b>${sets}</b><span>Total sets</span></div>` : ''}${n ? `<div><b>${n}</b><span>${s.type === 'fitness' ? (n === 1 ? 'Run' : 'Runs') : s.type === 'gym' ? 'Exercises' : 'Steps'}</span></div>` : ''}</div>` : s.est ? '' : '<div class="drop" style="margin-top:20px">No exercises listed for this workout</div>'}
  ${dn ? `<div class="panel stackc">${summary(l) || '<p>Completed</p>'}</div>` : ''}${s.note ? `<p class="dim" style="margin:18px 0 0">${esc(s.note)}</p>` : ''}
  ${s.blocks.filter(b => b.items.length).map(b => `<section><div class="kv sech"><h2>${esc(b.name)}</h2>${b.time ? `<span class="acc">${b.time}</span>` : ''}</div>${b.items.map(x => exRow(x)).join('')}</section>`).join('')}
  ${l ? `<button class="link" ${act('clear', key)}>Clear this log</button>` : ''}</div>
  <div class="cta"><button class="btn" ${pre ? act('now', s.ref) : act('start', key)}>${dn ? 'Open workout' : l ? 'Resume workout' : 'Start workout'}</button></div></div>`;
}
const mi = (i, t, a, v) => `<button class="mi" ${act(a, v)}>${ic(i)}<b>${t}</b></button>`;
function oMenu({ key }) {
  const s = find(key), dn = done(key); if (!s) return '';
  return sheet(`<div style="padding-right:50px"><small>${nice(s.date)}</small><h2>${esc(s.title)}</h2></div><div>${dn ? '' : mi('program', 'View workout', 'open', key) + mi('swap', 'Swap workout', 'swap', key)}${mi('plan', 'Move to another day', 'moveask', key)}${s.ref ? mi('heart', fav(s.ref) ? 'Remove from favorites' : 'Save to favorites', 'fav', s.ref) : ''}${s.add ? mi('program', 'Edit', 'form', s.add) + mi('x', 'Remove', 'rm', key) : dn ? '' : mi('x', 'Remove from plan', 'bench', key)}${mi('done', dn ? 'Edit results' : 'Mark as done', 'finish', key)}</div>`);
}
function oMove({ key }) { const s = find(key); return sheet(`<h2 style="padding-right:50px">Move ${esc(s.title)}</h2>${fld('mv', 'New date')}<button class="btn" ${act('movego', key)}>Move workout</button>`); }
function oSwap({ key, src }) {
  const s = find(key), p = prog(), w = wkOf(s.date), team = p && w >= 0 ? Object.values(Object.fromEntries([...Array(7)].flatMap((_, d) => planDay(w, d)).map(x => [x.title, x]))).map(x => [x.ref, x]) : [], l = (src === 'favs' ? favList() : src === 'plan' ? team : Object.entries(LIB)).filter(([, x]) => x.title !== s.title);
  return sheet(`<div style="padding-right:50px"><small>Swap out ${esc(s.title)}</small><h2>Swap workout</h2></div><div class="chips">${[['lib', 'Library'], ['favs', 'Favorites'], ['plan', 'This week’s plan']].map(([k, n]) => `<button ${act('swsrc', k)} aria-pressed="${k === src}">${n}</button>`).join('')}</div><div class="stackc" style="gap:8px">${l.map(([r, x]) => `<div class="prow">${thumb(x)}<button class="hit" ${act('swgo', r)} aria-label="Swap in ${esc(x.title)}"></button><div class="grow"><small>${esc([TYPES[x.type], x.time].filter(Boolean).join(' • '))}</small><b class="wt">${esc(x.title)}</b></div></div>`).join('') || `<div class="drop">${src === 'favs' ? 'No favorites yet' : 'No program is live this week'}</div>`}</div>`);
}
function summary(l) {
  const nm = Object.fromEntries([...GYM_A, ...GYM_B, ...CIRCUIT, ...UBC.flatMap(b => b.items)].map(x => [x.id, x])), u = l.unit || 'lb';
  const g = [['Time', l.mins && l.mins + ' min'], ['Effort', l.rpe && l.rpe + '/10']].filter(x => x[1]);
  const sets = Object.entries(l.x || {}).filter(([k, v]) => nm[k] && v.sets?.some(s => s.ok));
  return `${g.length ? `<div class="dl">${g.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>` : ''}${l.note ? `<p>${esc(l.note)}</p>` : ''}${sets.length ? `<div>${sets.map(([k, v]) => `<div class="kv" style="padding:6px 0"><span>${esc(nm[k].name)}</span><b style="text-align:right">${v.sets.filter(s => s.ok).map(s => esc(s.w ? `${fmtW(s.w)} ${u} × ${s.r ?? ''}` : s.r ?? 'max')).join(', ')}</b></div>`).join('')}</div>` : ''}`;
}
const nextMon = () => { const t = today(); return dow(t) === 0 ? t : plus(monday(t), 7); };
function oLive({ date }) {
  const d = date, ok = /^\d{4}-\d\d-\d\d$/.test(d), k = ok ? dow(d) : 0;
  return sheet(`<h2 style="padding-right:50px">Off season</h2>${fld('lv', 'Start date')}
  ${ok ? `<div class="dl"><div><small>Week 1, day 1</small><b>${nice(d)}</b></div><div><small>Last session</small><b>${nice(plus(d, 41))}</b></div></div>${k ? `<div class="stackc" style="gap:4px"><p>The plan is written Monday to Sunday. Starting on a ${pd(d).toLocaleDateString('en-US', { weekday: 'long' })} shifts every day, so the Monday gym session lands on ${pd(d).toLocaleDateString('en-US', { weekday: 'long' })}s.</p><button class="link" ${act('lvset', plus(monday(d), 7))}>Use Monday, ${nice(plus(monday(d), 7), { month: 'short', day: 'numeric' })}</button></div>` : '<p>Monday start, so each day matches the plan.</p>'}` : ''}
  <button class="btn" ${act('golive')} ${ok ? '' : 'disabled'}>${prog() ? 'Save new start date' : 'Start'}</button>${prog() ? '<small>Sessions you already logged stay with their workouts.</small>' : ''}`);
}
const KINDS = ['team', 'match', 'gym', 'fitness', 'skill', 'offfeet', 'activation', 'mobility', 'recovery'];
const libOf = type => Object.entries(LIB).filter(([, s]) => s.type === type);
function oForm(o) {
  const f = o.f;
  return `<div class="sheet pop" role="dialog" aria-modal="true" aria-label="${o.id ? 'Edit session' : 'Add a session'}"><button class="ico x" ${act('close')} aria-label="Close">${ic('x')}</button>
  <div class="row fh"><div class="grow"><small>${o.id ? 'Edit session' : 'Add a session'}</small><h2>${TYPES[f.type]}</h2></div></div>
  <label>Name<input id="f-title" data-f="title" maxlength="80" autocomplete="off" value="${esc(f.title)}"></label>
  ${libOf(f.type).length || f.ref ? fld('f-ref', 'Workout') : ''}
  <div class="pair">${fld('f-date', 'Date')}${fld('f-time', 'Time')}</div>
  <div class="${f.every ? 'pair' : ''}">${fld('f-every', 'Repeat')}${f.every ? fld('f-until', 'Until') : ''}</div>
  <button class="btn" ${act('fsave')}>${o.id ? 'Save changes' : 'Add to schedule'}</button></div>`;
}

/* ---------- pickers: one dark popover for lists, dates and times ---------- */
let K = null; // {id, m: month shown}
function pkDef(id) {
  const o = S.ov, f = o?.f, F = k => ({ val: f[k] || '', set: v => { f[k] = v; } });
  switch (id) {
    case 'f-ref': return { kind: 'list', val: f.ref || '', opts: [['', 'Custom'], ...libOf(f.type).map(([k, s]) => [k, s.title]), ...(f.ref && !LIB[f.ref] ? [[f.ref, tpl(f.ref)?.title || 'Program workout']] : [])],
      set: v => { const std = !f.title.trim() || f.title === TYPES[f.type] || (f.ref && tpl(f.ref)?.title === f.title); f.ref = v; if (std) f.title = v ? tpl(v).title : TYPES[f.type]; } };
    case 'f-every': return { kind: 'list', ...F('every'), opts: [['', 'Does not repeat'], ['1', 'Every week']] };
    case 'f-date': return { kind: 'date', ...F('date') };
    case 'f-until': return { kind: 'date', ...F('until'), none: 'No end date' };
    case 'f-time': return { kind: 'time', ...F('time'), none: 'Any time' };
    case 'lv': case 'mv': return { kind: 'date', val: o.date, set: v => { o.date = v; } };
    case 'o-reps': case 'o-every': { const p = itemsOf(find(o.key)).find(x => x.k === 'run'), R = RUNS[p.r], rp = id === 'o-reps', l = rp ? p.reps : R.every; return { kind: 'list', val: String((rp ? o.reps : o.every) ?? (rp ? l.at(-1) : l[0])), opts: l.map(n => [String(n), rp ? String(n) : n + ' seconds']), set: v => { o[rp ? 'reps' : 'every'] = +v; C = null; } }; }
  }
}
const pkText = d => d.kind === 'list' ? d.opts.find(x => x[0] === d.val)?.[1] : !d.val ? d.none : d.kind === 'date' ? nice(d.val, { month: 'short', day: 'numeric', year: 'numeric' }) : clockT(d.val);
const fld = (id, label) => { const d = pkDef(id); return `<div class="fl"><span id="${id}-l">${label}</span><button type="button" class="inp" id="${id}" ${act('pk', id)} aria-haspopup="${d.kind === 'list' ? 'listbox' : 'dialog'}" aria-expanded="${K?.id === id}" aria-labelledby="${id}-l ${id}"><span class="grow ${d.val || d.kind === 'list' ? '' : 'dim'}">${esc(pkText(d))}</span>${ic(d.kind === 'date' ? 'plan' : d.kind === 'time' ? 'clock' : 'down')}</button></div>`; };
const T12 = v => { const [h, m] = (v || '18:00').split(':').map(Number); return { h: h % 12 || 12, m, p: h < 12 ? 'AM' : 'PM' }; };
function drawPk(first) {
  const box = $('#pk'), el = K && $('#' + K.id); if (!el) { K = null; box.innerHTML = ''; box.hidden = true; return; }
  const d = pkDef(K.id), old = [...box.querySelectorAll('.pcol')].map(c => c.scrollTop); let h = '';
  const o = (a, v, t, on, x = '') => `<button type="button" ${act(a, v)} class="${on ? 'on' : ''}" ${x}>${t}</button>`;
  if (d.kind === 'list') h = `<div class="plist" role="listbox">${d.opts.map(([v, t]) => o('pkset', v, `<span class="grow">${esc(t)}</span>${v === d.val ? ic('ok') : ''}`, v === d.val, `role="option" aria-selected="${v === d.val}"`)).join('')}</div>`;
  if (d.kind === 'date') {
    const m = K.m, a = monday(m), n = Math.ceil((dow(m) + new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate()) / 7) * 7;
    h = `<div class="row pmh"><b class="grow">${nice(m, { month: 'long', year: 'numeric' })}</b><button type="button" class="ico" ${act('pkm', -1)} aria-label="Previous month">${ic('l')}</button><button type="button" class="ico" ${act('pkm', 1)} aria-label="Next month">${ic('r')}</button></div><div class="pcal">${DAY.map(x => `<small>${x[0]}</small>`).join('')}${[...Array(n)].map((_, i) => { const x = plus(a, i); return o('pkset', x, pd(x).getDate(), x === d.val, `aria-label="${nice(x)}" ${x === today() ? 'aria-current="date"' : ''} ${x.slice(0, 7) === m.slice(0, 7) ? '' : 'data-out'}`); }).join('')}</div>`;
  }
  if (d.kind === 'time') { const t = T12(d.val), ms = [...new Set([...Array(12)].map((_, i) => i * 5).concat(d.val ? t.m : []))].sort((x, y) => x - y), on = !!d.val;
    h = `<div class="ptime"><div class="pcol" role="group" aria-label="Hour">${[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(x => o('pkt', 'h' + x, x, on && x === t.h)).join('')}</div><div class="pcol" role="group" aria-label="Minutes">${ms.map(x => o('pkt', 'm' + x, String(x).padStart(2, '0'), on && x === t.m)).join('')}</div><div class="pcol" role="group" aria-label="AM or PM">${['AM', 'PM'].map(x => o('pkt', 'p' + x, x, on && x === t.p)).join('')}</div></div>`; }
  if (d.none || d.kind !== 'list') h += `<div class="row pft">${d.none ? `<button type="button" class="link grow" ${act('pkset', '')}>${d.none}</button>` : ''}${d.kind === 'date' ? `<button type="button" class="link grow" ${act('pkset', today())}>Today</button>` : ''}${d.kind === 'time' ? `<button type="button" class="btn sm" ${act('pkx')}>Done</button>` : ''}</div>`;
  box.innerHTML = h; box.hidden = false; box.className = 'k-' + d.kind;
  const f = el.getBoundingClientRect(), W = innerWidth, H = innerHeight; box.style.width = Math.min(W - 24, d.kind === 'list' ? f.width : d.kind === 'date' ? 316 : 260) + 'px';
  const ph = box.offsetHeight, pw = box.offsetWidth, below = f.bottom + 6 + ph <= H - 10; box.style.left = Math.max(12, Math.min(f.left, W - pw - 12)) + 'px'; box.style.top = (below ? f.bottom + 6 : f.top - 6 - ph >= 10 ? f.top - 6 - ph : Math.max(10, H - ph - 10)) + 'px'; box.style.transformOrigin = below ? 'top' : 'bottom';
  if (first) { box.querySelectorAll('.pcol,.plist').forEach(c => { const x = c.querySelector('.on') || (c.ariaLabel === 'Hour' ? c.children[6] : null); if (x) c.scrollTop = x.offsetTop - c.clientHeight / 2 + 22; }); if (!STILL()) box.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 140, easing: 'ease-out' }); (box.querySelector('.on') || box.querySelector('[aria-current]') || box.querySelector('button')).focus({ preventScroll: true }); }
  else box.querySelectorAll('.pcol').forEach((c, i) => { c.scrollTop = old[i] || 0; });
}
function closePk(focus) { if (!K) return; const id = K.id; K = null; $('#pk').innerHTML = ''; $('#pk').hidden = true; const el = $('#' + id); el?.setAttribute('aria-expanded', false); if (focus) el?.focus({ preventScroll: true }); }

/* ---------- add menu: slides up above the + button ---------- */
const STILL = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
let menuOn = false, menuDate = '', menuAnim = null;
function menu(on, date) {
  const m = $('#fm'), b = $('#fab'), sc = $('#fs'); if (on === menuOn) return; menuOn = on; menuDate = date || '';
  b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Close menu' : 'Add a session'); b.classList.toggle('open', on); sc.classList.toggle('open', on); menuAnim?.cancel(); menuAnim = null;
  if (on) { m.innerHTML = `<div class="fml">${KINDS.map(k => `<button type="button" ${act('add', k)}><b>${TYPES[k]}</b></button>`).join('')}</div>`; m.hidden = false; m.firstChild.scrollTop = 0; }
  const end = () => { if (!menuOn) { m.hidden = true; m.innerHTML = ''; } };
  if (STILL()) end(); else {
    const fr = [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }];
    menuAnim = m.animate(on ? fr : fr.slice().reverse(), { duration: on ? 260 : 180, easing: on ? 'cubic-bezier(.2,.8,.2,1)' : 'ease-in', fill: on ? 'none' : 'forwards' }); menuAnim.onfinish = () => { if (!menuOn) { end(); menuAnim?.cancel(); } };
  }
  if (on) m.querySelector('button').focus({ preventScroll: true });
}
function oSettingsOld() {
  const c = cfg();
  return sheet(`<h2>Settings</h2><div class="row pf"><span class="avl">${avatar()}</span><div class="grow row"><label class="btn sm alt">${face() ? 'Change photo' : 'Add your photo'}<input id="face" type="file" accept="image/*"></label>${face() ? `<button class="link" ${act('noface')}>Remove</button>` : ''}</div></div><div class="kv"><span>Weights in</span><div class="tabs">${['lb', 'kg'].map(u => `<button ${act('unit', u)} aria-pressed="${c.unit === u}">${u}</button>`).join('')}</div></div><div class="kv"><span>Timer sounds</span><div class="tabs">${[['on', true], ['off', false]].map(([n, v]) => `<button ${act('sound', n)} aria-pressed="${c.sound === v}">${n === 'on' ? 'On' : 'Off'}</button>`).join('')}</div></div>
  <div class="kv"><span>Full recovery day</span><div class="tabs">${[[3, 'Thursday'], [5, 'Saturday']].map(([v, n]) => `<button ${act('restday', v)} aria-pressed="${c.rest === v}">${n}</button>`).join('')}</div></div>
  <button class="mi" ${act('tabx', 'library')}><b class="grow">Programs</b>${ic('r')}</button><button class="mi" style="margin-top:-18px" ${act('tabx', 'progress')}><b class="grow">Your results and history</b>${ic('r')}</button>
  <h3>Put it on your home screen</h3><ol><li><b>iPhone:</b> open this page’s link in Safari and sign in to Claude. Tap Share, then Add to Home Screen.</li><li><b>Android:</b> open the link in Chrome and sign in. Open the menu, then Add to Home screen.</li><li><b>Desktop:</b> open the same link in your browser and bookmark it, or install it from the Claude desktop app.</li></ol><small>${syncNote() ? syncNote() + '. ' : ''}You need a connection to open the app.</small><claude-share></claude-share>`);
}
function oAsk(o) { return sheet(`<h2 style="padding-right:50px">${esc(o.q)}</h2><p>${esc(o.b)}</p><div class="row">${o.btns.map(([n, a, v], i) => `<button class="btn grow ${i ? 'alt' : ''}" ${act(a, v)}>${esc(n)}</button>`).join('')}</div>`); }

/* ---------- workout player ---------- */
let T = null, C = null, ac = null;
const itemsOf = s => s.blocks.flatMap(b => b.items);
function ensure(s) { let l = log(s.key); if (!l) { l = { st: 'active', d: s.date || today(), ty: s.type, ti: s.title, t0: Date.now(), x: {}, unit: cfg().unit }; put('log_' + s.key, l); } return l; }
const edit = (key, fn) => { const l = JSON.parse(JSON.stringify(log(key))); l.x ||= {}; fn(l); put('log_' + key, l); };
// every item is a row of sets: a lift or run has its set count, a checklist step has one. Steps, and runs logged by older versions, are stored as 1.
const setsOf = (l, p) => { const v = l.x?.[p.id], a = (v?.sets || []).map(s => ({ ...s })); while (a.length < (p.sets || 1)) a.push(v && !v.sets ? { ok: true } : {}); return a; };
const keepSets = (l, p, a) => { if (p.k === 'lift') l.x[p.id] = { sets: a }; else if (!a.some(x => x.ok)) delete l.x[p.id]; else l.x[p.id] = p.k === 'run' ? { sets: a } : 1; };
const itemDone = (l, p) => setsOf(l, p).every(x => x.ok);
const allDone = (s, l) => itemsOf(s).every(p => itemDone(l, p));
// a finished workout with a set opened up again is no longer complete
const reopen = l => { if (l.st === 'done') { l.st = 'active'; l.redo = 1; } };
// weight to suggest for a set: the last one entered this session, then the program target, then last time
const hintW = (s, p, a, i) => { const base = p.kind === 'w' && s.load > 0 ? week1(p.id) : null; return a.slice(0, i).reverse().find(q => q.w != null)?.w ?? (base ? r25(base * LOAD[s.load]) : lastSets(p.id, s.key)?.sets[0]?.w ?? null); };
function tick(s, p, a, i) { const x = a[i]; if (x.ok) return; x.ok = true; if (p.k !== 'lift') return; if (hasW(p) && x.w == null) { const n = hintW(s, p, a, i); if (n != null) x.w = num(fmtW(n)); } if (x.r == null && p.reps !== 'AMRAP') x.r = p.reps; }
// Saves the session. It only counts as completed once every set is ticked; all = tick everything first.
function finish(key, all) {
  const s = find(key); let ok = false;
  edit(key, l => {
    if (all) for (const p of itemsOf(s)) { const a = setsOf(l, p); a.forEach((_, i) => tick(s, p, a, i)); keepSets(l, p, a); }
    ok = l.st === 'done' || allDone(s, l); if (!ok) return;
    const m = Math.round((Date.now() - l.t0) / 6e4); if (!l.t1 && !l.quick && l.mins == null && m > 0 && m <= 300) l.mins = m;
    l.st = 'done'; l.t1 ||= Date.now(); delete l.quick; delete l.redo;
  });
  T = C = null; try { lock?.release(); } catch { } S.ov = null; draw(); toast(ok ? 'Workout complete' : 'Progress saved. Tick every set to complete it.');
}
const demo = n => `https://www.youtube.com/results?search_query=${encodeURIComponent(n + ' exercise technique')}`;
const circles = (l, p) => `<div class="scs">${setsOf(l, p).map((x, i) => `<button class="sc ${x.ok ? 'on' : ''}" ${act('set', p.id + ':' + i)} aria-pressed="${!!x.ok}" aria-label="${esc(p.name)}, set ${i + 1} done">${i + 1}</button>`).join('')}</div>`;
// opened by tapping the exercise: targets, demo, and weight and reps per set
function liftMore(s, l, p) {
  const u = l.unit || cfg().unit, W = hasW(p), sets = setsOf(l, p), base = p.kind === 'w' && s.load > 0 ? week1(p.id) : null, tgt = base ? r25(base * LOAD[s.load]) : null, last = lastSets(p.id, s.key);
  const more = [p.note && esc(p.note), p.kind === 'w' && s.load != null && (tgt ? `Target <b class="acc">${fmtW(tgt)} ${u}</b>, ${Math.round(LOAD[s.load] * 100)}% of ${fmtW(base)} ${u} from week 1` : s.load ? `Target is ${Math.round(LOAD[s.load] * 100)}% of week 1. Log week 1 and it is worked out for you.` : 'Choose a moderate weight. Later weeks build on it.'), last && `Last time, ${nice(last.d)}: ${last.sets.map(x => (x.w ? fmtW(x.w) + ' × ' : '') + esc(x.r ?? 'max')).join(', ')}`, `${p.rest / 60} min rest between sets`].filter(Boolean);
  return `<div class="exm">${more.map(m => `<p>${m}</p>`).join('')}<div class="set ${W ? '' : 'nw'} sh"><span>Set</span>${W ? `<span>${u}</span>` : ''}<span>${esc(p.unit)}</span></div>
  ${sets.map((x, i) => `<div class="set ${W ? '' : 'nw'} ${x.ok ? 'ok' : ''}"><b style="text-align:center">${i + 1}</b>${W ? `<input id="w${i}" inputmode="decimal" aria-label="Set ${i + 1} weight" data-s="w" data-p="${p.id}" data-i="${i}" value="${x.w ?? ''}" placeholder="${fmtW(hintW(s, p, sets, i))}">` : ''}<input id="r${i}" inputmode="numeric" aria-label="Set ${i + 1} ${esc(p.unit)}" data-s="r" data-p="${p.id}" data-i="${i}" value="${x.r ?? ''}" placeholder="${p.reps === 'AMRAP' ? 'max' : p.reps}"></div>`).join('')}
  <div class="row">${p.kind === 'h' ? `<button class="btn sm alt" ${act('hold', p.reps)}>Start ${p.reps}s hold</button>` : ''}<button class="link" ${act('addset', p.id)}>Add a set</button><a class="link" href="${demo(p.name)}" target="_blank" rel="noopener">Find a demo on YouTube</a></div></div>`;
}
function exItem(s, l, p) {
  if (p.k === 'task') return `<div class="ex tk"><div class="grow">${exName(p)}${exSub(p)}</div>${circles(l, p)}</div>`;
  if (p.k === 'run') return `<div class="ex">${exName(p)}${exSub(p)}${circles(l, p)}${runMore(p)}</div>`;
  const open = S.ov.x === p.id;
  return `<div class="ex"><button class="exh" ${act('exopen', p.id)} aria-expanded="${open}"><span class="grow">${exName(p)}${exSub(p)}</span>${ic(open ? 'up' : 'down')}</button>${circles(l, p)}${open ? liftMore(s, l, p) : ''}</div>`;
}
const setRestT = x => x.sets > 1 ? '2 min' + (RUNS[x.r].suggested || x.suggested ? ' (suggested)' : '') : '';
function runMore(p) {
  if (RUNS[p.r].desc) return `<div class="stackc"><p>${esc(RUNS[p.r].desc)}</p>${RUNS[p.r].every ? '<div class="clock" id="clk"></div>' : ''}</div>`;
  const R = RUNS[p.r], o = S.ov, reps = o.reps ?? p.reps.at(-1), every = o.every ?? R.every[0], how = p.all65 ? ['Stand on the 18-yard box line in a split stance, front foot on the line. Start the clock.', 'Sprint flat out all the way to the 65m cone (7–8s).', 'Slow down gradually, walk back to the line, and go again on the 20s or 30s clock. Take full recovery if you need it.', 'Stop the set if your times drop off badly.'] : R.how();
  const grid = [['Reps and sets', runDose(p)], ['Target time', p.all65 ? '7–8s (0–65m)' : R.target], ['Going every', R.everyT], ['Effort', p.effort || R.effort], ['Between sets', setRestT(p)], ['Clock time', p.clock]].filter(x => x[1]);
  return `<div class="two flip"><div class="stackc">${pitch(p)}<p>${esc(p.all65 ? 'One cone at 65m from the 18-yard box line.' : R.marks)}</p><div class="dl">${grid.map(([a, b]) => `<div><small>${a}</small><b>${esc(b)}</b></div>`).join('')}</div></div>
  <div class="stackc"><div class="clock" id="clk"></div>
  ${p.reps.length > 1 || R.every.length > 1 ? `<div class="${p.reps.length > 1 && R.every.length > 1 ? 'pair' : ''}">${p.reps.length > 1 ? fld('o-reps', R.seq ? 'Sequences' : 'Reps') : ''}${R.every.length > 1 ? fld('o-every', 'Go every') : ''}</div>` : ''}</div></div>
  <div class="stackc"><h3>How to do it</h3><ol>${how.map(h => `<li>${esc(h)}</li>`).join('')}</ol><p><b>${esc(R.cue)}</b></p>${p.note || (R.note && R.note) ? `<small>${esc([p.note, R.note, p.all65 && 'The plan gives no rep count this week. Week 5 was 6 reps, so this is 6 reps, all to 65m.'].filter(Boolean).join(' '))}</small>` : p.all65 ? '<small>The plan gives no rep count this week. Week 5 was 6 reps, so this is 6 reps, all to 65m.</small>' : ''}</div>`;
}
function oPlay(o) {
  const s = find(o.key), l = log(o.key); if (!s || !l) return ''; const its = itemsOf(s), all = its.flatMap(p => setsOf(l, p)), n = all.filter(x => x.ok).length, pc = all.length ? Math.round(n / all.length * 100) : 0, full = all.length && n === all.length;
  return `<div class="pl" role="dialog" aria-modal="true" aria-label="${esc(s.title)}"><div class="plbg">${art(s)}</div><div class="plh"><div class="row" style="flex-wrap:nowrap"><button class="ico" ${act('close')} aria-label="Close and keep progress">${ic('x')}</button><b class="grow pt"><span id="el2"></span>${all.length ? ` • ${n} of ${all.length} done` : ''}</b></div>${all.length ? `<div class="bar" role="img" aria-label="${pc}% done"><i style="width:${pc}%"></i></div>` : ''}</div>
  <div class="plb"><div><h1>${esc(s.title)}</h1>${its.length ? s.blocks.filter(b => b.items.length).map(b => `<section><h2 class="sech">${esc(b.name)}</h2>${b.items.map(p => exItem(s, l, p)).join('')}</section>`).join('') : `${s.note ? `<p>${esc(s.note)}</p>` : ''}<div class="clock"><small>Time on the clock</small><div class="big" id="el" style="font-size:var(--t-clock)">0:00</div></div><p class="dim">The clock keeps counting if you lock your phone.</p>`}
  <div class="stackc">${full ? '' : `<button class="btn" ${act('complete')}>Complete workout</button>`}${all.length ? `<button class="btn ${full ? '' : 'alt'}" ${act('save')}>Save session</button>` : ''}</div></div></div>
  <div class="plf" id="rest" hidden><div class="dock"><span id="bt" class="grow"></span><span id="rb"></span></div></div></div>`;
}
/* timers read the wall clock, so they stay right when the screen sleeps */
function beep(f = 880, d = .16) { if (!cfg().sound || !ac) return; try { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.25, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch { } }
let lock; async function awake() { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch { } try { lock = await navigator.wakeLock?.request('screen'); } catch { } }
function buildClock(p, reps, every) {
  const R = RUNS[p.r], segs = [{ k: 'ready', dur: 10 }], n = R.seq ? reps * 2 : reps;
  for (let s = 1; s <= p.sets; s++) {
    for (let r = 1; r <= n; r++) { let w = p.all65 ? [7, 8] : R.seq && r % 2 === 0 ? R.work2 : p.r === '1' && r === n ? [7, 8] : R.work; segs.push({ k: 'rep', s, r, n, w, dur: s === p.sets && r === n ? w[1] : every, tag: p.r === '1' && !p.all65 && r === n ? 'Final rep: to 65m' : R.seq ? (r % 2 ? 'Short: 72m' : 'Long: 144m') : '' }); }
    if (s < p.sets) segs.push({ k: 'set', s, dur: R.setRest || 120 });
  }
  return { id: p.id, segs, sets: p.sets, easy: R.easy, acc: 0, t0: 0, on: false, last: '' };
}
const clockNow = () => { let e = C.acc + (C.on ? (Date.now() - C.t0) / 1000 : 0), i = 0; while (i < C.segs.length && e >= C.segs[i].dur) e -= C.segs[i++].dur; return { i, e }; };
const segStart = i => C.segs.slice(0, i).reduce((t, x) => t + x.dur, 0);
function drawClock(force) {
  const box = $('#clk'), o = S.ov; if (!box || o?.t !== 'play') return; const p = itemsOf(find(o.key)).find(x => x.k === 'run'); if (!p) return;
  if (!C || C.id !== p.id || C.key !== o.key) { C = buildClock(p, o.reps ?? p.reps.at(-1), o.every ?? RUNS[p.r].every[0]); C.key = o.key; force = 1; }
  const { i, e } = clockNow(), g = C.segs[i], end = !g; if (end && C.on) { C.on = false; C.acc = segStart(C.segs.length) + .01; beep(1200, .7); force = 1; }
  const go = g?.k === 'rep' && e < g.w[1], left = g ? g.dur - e : 0, idle = !C.on && !C.acc;
  if (C.on && g) { const s = Math.ceil(left), id = i + ':' + s; if (id !== C.last) { if (s <= 3 && s > 0) beep(660); C.last = id; } if (C.seg !== i) { if (g.k === 'rep') beep(1040, .4); C.seg = i; C.stop = 0; } if (g.k === 'rep' && !go && !C.stop) { C.stop = 1; beep(500, .3); } }
  const tot = segStart(C.segs.length), n = end ? 'Done' : go ? mmss(Math.floor(e)) : mmss(left), hd = end ? 'Finished' : idle ? 'Interval clock' : g.k === 'ready' ? 'Get ready' : g.k === 'set' ? 'Rest between sets' : go ? 'Run' : C.easy || 'Rest', sub = end ? '' : idle ? `${C.sets} set${C.sets > 1 ? 's' : ''}, ${mmss(tot - 10)} in total` : g.k === 'rep' ? `Set ${g.s} of ${C.sets}, rep ${g.r} of ${g.n}` : g.k === 'set' ? `Set ${g.s + 1} is next` : 'First rep coming up', t2 = !end && !idle && g.k === 'rep' ? (g.tag ? g.tag + '. ' : '') + (go ? `Target ${g.w[1] < 100 ? [...new Set(g.w)].join('–') + 's' : g.w.map(mmss).join('–')}` : 'Next rep starts at zero') : '';
  const fr = end ? 1 : idle ? 0 : e / g.dur, L = 2 * Math.PI * 88;
  if (force || !$('#cn')) box.innerHTML = `<b id="ch" style="font-size:var(--t-lg)"></b><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88" fill="none" stroke="#2a3131" stroke-width="13"/><circle id="ca" cx="100" cy="100" r="88" fill="none" stroke="#78f0d2" stroke-width="13" stroke-linecap="round" stroke-dasharray="${L}" transform="rotate(-90 100 100)"/><text id="cn" class="n" x="100" y="126"></text></svg><span id="cs"></span><small id="c2" style="color:var(--ink);min-height:21px"></small><div class="row" style="justify-content:center"><button class="btn sm" ${act('cplay')}>${end ? 'Restart' : C.on ? 'Pause' : idle ? 'Start clock' : 'Resume'}</button>${idle || end ? '' : `<button class="btn sm alt" ${act('cprev')}>Back</button><button class="btn sm alt" ${act('cskip')}>Skip</button><button class="btn sm alt" ${act('creset')}>Reset</button>`}</div>`;
  $('#ch').textContent = hd; $('#cn').textContent = idle ? '0:10' : n; $('#cn').style.fontSize = n.length > 4 ? '56px' : ''; $('#cs').textContent = sub; $('#c2').textContent = t2; $('#ca').style.strokeDashoffset = L * (1 - fr); box.classList.toggle('run', !!go && !idle);
}
function tickAll() {
  const o = S.ov; if (o?.t !== 'play') return; const l = log(o.key); if (!l) return;
  const el = l.st === 'done' ? (l.mins || 0) * 60 : (Date.now() - l.t0) / 1000, tx = el > 6 * 3600 ? '' : mmss(Math.floor(el)); if ($('#el2')) $('#el2').textContent = tx; if ($('#el')) $('#el').textContent = tx || '0:00';
  const bt = $('#bt');
  if (T) { const left = (T.end - Date.now()) / 1000, n = Math.ceil(left); if (left <= 0) { beep(1040, .6); try { navigator.vibrate?.(300); } catch { } toast(T.hold ? 'Hold complete' : 'Rest over. Next set.'); T = null; } else if (n <= 3 && T.b !== n) { T.b = n; beep(660); } }
  if (bt) { $('#rest').hidden = !T; const k = T ? (T.hold ? 'Hold' : 'Rest') : ''; bt.className = T ? 'acc' : ''; bt.innerHTML = `<b>${T ? mmss((T.end - Date.now()) / 1000) : tx || '0:00'}</b><small>${k || 'Elapsed'}</small>`; const rb = $('#rb'); if (T && !rb.firstChild) rb.innerHTML = `<button class="btn sm alt" ${act('more')}>+15s</button><button class="btn sm alt" ${act('stop')}>Skip</button>`; if (!T && rb.firstChild) rb.innerHTML = ''; }
  drawClock();
}
setInterval(tickAll, 200);

/* ---------- drawing and events ---------- */
const oProgset = () => sheet(`<h2 style="padding-right:50px">Off season</h2><div>${mi('plan', 'Change start date', 'live')}${mi('x', 'End program', 'end')}</div>`);
const OV = { progset: oProgset, preview: oPreview, menu: oMenu, move: oMove, swap: oSwap, live: oLive, form: oForm, settings: oSettings, ask: oAsk, play: oPlay };
OV.photo = oPhoto; OV.crop = oCrop;

/* ---------- profile photo: upload, crop and zoom ---------- */
function oPhoto() {
  return sheet(`<h2 style="padding-right:50px">Profile photo</h2><div><label class="mi" style="position:relative;cursor:pointer">${ic('plus')}<b>${face() ? 'Change photo' : 'Upload photo'}</b><input id="face" type="file" accept="image/*" style="position:absolute;inset:0;width:100%;min-height:0;opacity:0;cursor:pointer;border:0;padding:0"></label>${face() ? mi('x', 'Remove photo', 'noface') : ''}</div>`);
}
function openCrop(file) {
  const r = new FileReader();
  r.onload = () => { S.ov = { t: 'crop', src: r.result, x: 0, y: 0, z: 1 }; drawOv(); };
  r.onerror = () => toast('That file could not be read as a photo');
  r.readAsDataURL(file);
}
function oCrop(o) {
  return sheet(`<h2 style="padding-right:50px">Adjust photo</h2><p>Drag to move. Use the slider to zoom.</p><div id="crf" style="position:relative;width:100%;max-width:300px;aspect-ratio:1;margin:0 auto;border-radius:50%;overflow:hidden;touch-action:none;cursor:grab;background:#000"><img id="cri" src="${o.src}" alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;transform:translate(${o.x}px,${o.y}px) scale(${o.z})"></div><label class="fl">Zoom<input id="crz" type="range" min="1" max="3" step="0.01" value="${o.z}"></label><div class="row"><button class="btn grow" ${act('cropsave')}>Save photo</button><button class="btn alt" ${act('close')}>Cancel</button></div>`);
}
const crF = () => $('#crf')?.clientWidth || 260;
function crClamp(o) { const im = $('#cri'); if (!im?.naturalWidth) return; const F = crF(), s = F / Math.min(im.naturalWidth, im.naturalHeight) * o.z, mx = Math.max(0, s * im.naturalWidth / 2 - F / 2), my = Math.max(0, s * im.naturalHeight / 2 - F / 2); o.x = Math.max(-mx, Math.min(mx, o.x)); o.y = Math.max(-my, Math.min(my, o.y)); }
function crPaint() { const im = $('#cri'); if (im) im.style.transform = `translate(${S.ov.x}px,${S.ov.y}px) scale(${S.ov.z})`; }
let crDrag = null;
document.addEventListener('pointerdown', e => { const f = e.target.closest?.('#crf'); if (!f || S.ov?.t !== 'crop') return; crDrag = { x: e.clientX - S.ov.x, y: e.clientY - S.ov.y }; try { f.setPointerCapture(e.pointerId); } catch { } });
document.addEventListener('pointermove', e => { if (!crDrag || S.ov?.t !== 'crop') return; S.ov.x = e.clientX - crDrag.x; S.ov.y = e.clientY - crDrag.y; crClamp(S.ov); crPaint(); });
const crEnd = () => { crDrag = null; };
document.addEventListener('pointerup', crEnd);
document.addEventListener('pointercancel', crEnd);
document.addEventListener('input', e => { if (e.target.id === 'crz' && S.ov?.t === 'crop') { S.ov.z = +e.target.value; crClamp(S.ov); crPaint(); } });
function cropSave() {
  const o = S.ov, im = $('#cri');
  if (!im?.naturalWidth) return toast('Photo is still loading');
  const F = crF(), s = F / Math.min(im.naturalWidth, im.naturalHeight) * o.z, w = F / s, sx = im.naturalWidth / 2 - o.x / s - w / 2, sy = im.naturalHeight / 2 - o.y / s - w / 2;
  const c = document.createElement('canvas'); c.width = c.height = 192;
  c.getContext('2d').drawImage(im, sx, sy, w, w, 0, 0, 192, 192);
  put('me', { img: c.toDataURL('image/jpeg', .82) }); S.ov = null; draw(); toast('Photo saved');
}

/* ---------- settings: name and email, photo, timer sound, workout log ---------- */
const toggle = (a, on, label) => `<button ${act(a)} role="switch" aria-checked="${!!on}" aria-label="${label}" style="width:52px;height:30px;border-radius:99px;background:${on ? 'var(--mint)' : 'var(--up)'};border:1px solid var(--line);position:relative;flex:none"><span style="position:absolute;top:3px;left:${on ? 25 : 3}px;width:22px;height:22px;border-radius:50%;background:${on ? 'var(--on)' : '#dfe6e4'};transition:left .2s"></span></button>`;
function oSettings() {
  const c = cfg(), pr = (() => { try { return JSON.parse(localStorage.getItem('tm-profile')) || {}; } catch { return {}; } })();
  const row = (k, l, v, t = 'text') => `<label style="display:grid;grid-template-columns:112px minmax(0,1fr);align-items:center;gap:12px;min-height:56px;border-bottom:1px solid var(--line);font-size:var(--t-sm);color:var(--dim)"><span>${l}</span><input data-pf="${k}" type="${t}" value="${esc(v || '')}" autocomplete="${t === 'email' ? 'email' : 'off'}" style="width:100%;min-height:44px;background:transparent;border:0;padding:0;font-size:var(--t-md);color:var(--ink);outline:none"></label>`;
  const pic = avatar().replace('class="av"', 'class="av" style="width:112px;height:112px"');
  return `<div role="dialog" aria-modal="true" aria-label="Settings" style="position:fixed;inset:0;z-index:6;background:var(--bg);overflow-y:auto;padding:calc(12px + var(--st)) 20px calc(40px + var(--sb));display:grid;gap:28px;align-content:start">
  <div class="row" style="min-height:46px"><button class="ico" ${act('close')} aria-label="Close">${ic('x')}</button><h2 class="grow" style="text-align:center;padding-right:44px">Settings</h2></div>
  <div style="display:grid;justify-items:center"><button class="avl" ${act('photo')} aria-label="Change profile photo" style="position:relative;padding:0;border-radius:50%;width:112px;height:112px">${pic}<span style="position:absolute;right:-4px;bottom:-2px;color:var(--mint);display:grid;place-items:center;filter:drop-shadow(0 1px 3px #000)"><svg class="i" viewBox="0 0 24 24" style="width:22px;height:22px;stroke-width:2.2" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></svg></span></button></div>
  <div style="display:grid;border-top:1px solid var(--line)">${row('firstName', 'First name', pr.firstName)}${row('lastName', 'Last name', pr.lastName)}${row('email', 'Email', pr.email, 'email')}</div>
  <div class="kv" style="min-height:56px;align-items:center;border-bottom:1px solid var(--line)"><span>Timer sounds</span>${toggle('soundt', c.sound, 'Timer sounds')}</div>
  <div class="kv" style="padding-bottom:16px;align-items:center;border-bottom:1px solid var(--line)"><span>Add weights to all exercises<br><small>Log a weight for every gym exercise, including bodyweight moves and holds. Your last weight shows next time so you can build on it.</small></span>${toggle('allwt', c.allw, 'Add weights to all exercises')}</div>
  <button class="mi" ${act('tabx', 'progress')}><b class="grow">Workout Log</b>${ic('r')}</button>
  <small>${syncNote() ? syncNote() + '. ' : ''}You need a connection to open the app.</small>
  <button class="btn alt" style="gap:10px" ${act('logout')}>${ic('logout')}Log out</button>
  <button class="mi" ${act('wipeask')} style="color:#ff8a8a"><b class="grow">Clear app data</b></button></div>`;
}
let shown = '';
// The workout page slides up over the app and back down. Same easing as the + menu, a little longer because it travels the full screen.
function slideDet(box, el, open) {
  // phones: the top corners stay rounded while it moves and square off as it lands
  const phone = innerWidth < 700, y = phone ? 100 : 104, rad = '26px 26px 0 0';
  const at = { transform: 'translateY(0)', ...(phone && { borderRadius: '0px' }) }, off = { transform: `translateY(${y}vh)`, ...(phone && { borderRadius: rad }) };
  const near = phone ? [{ transform: `translateY(${y * .04}vh)`, borderRadius: rad, offset: open ? .96 : .04 }] : [];
  const o = { duration: open ? 420 : 260, easing: open ? 'cubic-bezier(.2,.8,.2,1)' : 'ease-in', fill: open ? 'none' : 'forwards' }, dim = [{ backgroundColor: 'transparent' }, { backgroundColor: '#000b' }];
  box.animate(open ? dim : dim.reverse(), o); return el.animate(open ? [off, ...near, at] : [at, ...near, off], o);
}
// keeps the closing page on screen in its own layer while it slides away
function leaveDet(el) {
  const y = el.querySelector('.plb').scrollTop, out = document.createElement('div'); out.className = 'ovout'; out.inert = true; out.append(el); $('#ov').before(out); el.querySelector('.plb').scrollTop = y;
  const a = slideDet(out, el, false); a.onfinish = a.oncancel = () => out.remove();
}
function drawOv() {
  if (K && !S.ov) closePk();
  const id = S.ov ? S.ov.t + (S.ov.key || '') : '', sc = $('#ov .plb') || $('#ov .sheet'), y = id === shown && sc ? sc.scrollTop : 0, fresh = id !== shown, det = $('#ov .det'), rise = !shown && S.ov?.t === 'preview' && !STILL(); shown = id;
  if (det && !S.ov && !STILL()) leaveDet(det);
  $('#ov').innerHTML = S.ov ? OV[S.ov.t](S.ov) : ''; $('#app').inert = !!S.ov; const n = $('#ov .plb') || $('#ov .sheet'); if (n) { n.scrollTop = y; if (fresh) { n.tabIndex = -1; n.focus({ preventScroll: true }); n.style.outline = 'none'; } } if (rise && $('#ov .det')) slideDet($('#ov'), $('#ov .det'), true); tickAll();
}
const draw = () => { drawMain(); drawOv(); };
const show = o => { S.ov = o; drawOv(); };
const item = id => itemsOf(find(S.ov.key)).find(p => p.id === id);
function newForm(d = {}) { return { type: 'team', title: 'Team training', date: S.tab === 'plan' ? (S.cal ? S.day : inProg(S.day)) : today(), time: '', every: '', until: '', note: '', ref: '', ...d }; }
function openPlay(key) { const s = find(key); if (!s) return; ensure(s); if (!C?.on) C = null; show({ t: 'play', key }); }
// point the Plan page at a day: in the program's dashboard when it falls inside, otherwise in its calendar week
const seeDay = d => { S.day = d; S.cal = inProg(d) !== d; };
const A = {
  cropsave: () => cropSave(),
  tab: v => { S.tab = v; S.cal = 0; if (v === 'plan' && prog()) S.day = inProg(today()); if (v === 'program' && prog()) S.wk = Math.min(5, Math.max(0, Math.floor(diff(today(), prog().start) / 7))); try { history.replaceState(null, '', '#' + v); } catch { } drawMain(); },
  day: v => { S.day = v; if (S.tab === 'plan' && prog() && !S.cal) { const w = wkOf(v); slideWeek(w, planDays(w)); } else drawMain(); }, wk: v => { S.wk = +v; slideWeek(S.wk, progDays(S.wk)); }, lib: v => { S.lib = v; drawMain(); },
  goday: v => { A.tab('plan'); seeDay(v); drawMain(); $('#d-' + v)?.scrollIntoView({ block: 'start' }); }, formon: v => { S.day = v; menu(true, v); }, favs: () => { S.lib = 'favs'; A.tab('library'); },
  car: v => { const c = $('#car'); c.scrollBy({ left: v * (c.children[0].offsetWidth + 14), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  fav: v => { const was = fav(v); was ? drop('fav_' + v) : put('fav_' + v, { on: 1 }); draw(); toast(was ? 'Removed from favorites' : 'Saved to favorites'); },
  menu: v => show({ t: 'menu', key: v }), moveask: v => show({ t: 'move', key: v, date: find(v).date }), swap: v => show({ t: 'swap', key: v, src: 'lib' }), swsrc: v => { S.ov.src = v; drawOv(); },
  bench: v => { const s = find(v); put('mv_' + v, { to: 'bench', from: s.date }); S.ov = null; draw(); toast('Removed from your plan'); },
  swgo: v => { const key = S.ov.key, s = find(key), x = tpl(v); if (s.add) { const a = G('add_' + s.add); a.every ? put('add_' + s.add, { ...a, ex: [...(a.ex || []), s.date] }) : drop('add_' + s.add); } else put('mv_' + key, { to: 'bench', from: s.date }); put('add_x' + Date.now().toString(36), { type: x.type, title: x.title, ref: v, date: s.date, time: '', note: '' }); S.ov = null; draw(); toast(`${x.title} swapped in`); },
  movego: v => { const d = S.ov.date, s = find(v); if (!/^\d{4}-\d\d-\d\d$/.test(d)) return toast('Pick a date'); if (s.add) { const a = G('add_' + s.add); if (a.every) { put('add_' + s.add, { ...a, ex: [...(a.ex || []), s.date] }); put('add_x' + Date.now().toString(36), { ...a, every: '', until: '', ex: [], date: d }); } else { const l = log(v); put('add_' + s.add, { ...a, date: d }); if (l && d !== s.date) { put('log_a-' + s.add + '-' + d, { ...l, d }); drop('log_' + v); } } } else { put('mv_' + v, { to: d }); if (log(v)) edit(v, x => { x.d = d; }); } S.ov = null; seeDay(d); draw(); toast('Moved to ' + nice(d)); },
  open: v => show({ t: 'preview', key: v }), close: () => { closePk(); if (S.ov?.back) return show(S.ov.back); if (S.ov?.t === 'play') { T = null; C = null; try { lock?.release(); } catch { } } S.ov = null; draw(); },
  settings: () => show({ t: 'settings', back: S.ov }),
  logout: () => window.tmLogout?.(),
  wipeask: () => show({ t: 'ask', q: 'Clear all app data?', b: 'This permanently deletes your profile, your program and schedule, your favorites and every workout and weight you have logged, on this device and from your account. It cannot be undone, and logging back in will not bring it back. You will need your team code to sign up again.', btns: [['Clear everything', 'wipeok', ''], ['Cancel', 'close', '']], back: S.ov }),
  wipeok: async () => {
    const b = $('#ov [data-a=wipeok]'); if (b.disabled) return; b.disabled = true; b.textContent = 'Clearing...';
    const token = lsGet('tm-session')?.token;
    // delete the account first; if that fails nothing on this device is touched. 401 means it is already gone.
    try { if (token) await api('profile', { method: 'DELETE', token }); }
    catch (e) { if (e.status !== 401) { drawOv(); return toast('Could not clear your data. Check your connection and try again.'); } }
    wiped = true; col = null; Object.values(wait).forEach(clearTimeout);
    ['hcfc-' + uid, 'hcfc-last', 'hcfc-local'].forEach(k => { try { localStorage.removeItem(k); } catch { } });
    try { history.replaceState(null, '', location.pathname); } catch { }
    window.tmLogout?.();
  },
  allwt: () => { put('set', { ...cfg(), allw: !cfg().allw }); draw(); }, photo: () => show({ t: 'photo', back: S.ov }), soundt: () => { put('set', { ...cfg(), sound: !cfg().sound }); draw(); }, unit: v => { put('set', { ...cfg(), unit: v }); draw(); }, sound: v => { put('set', { ...cfg(), sound: v === 'on' }); draw(); },
  restday: v => { put('set', { ...cfg(), rest: +v }); draw(); },
  progset: () => show({ t: 'progset' }),
  live: () => show({ t: 'live', date: prog()?.start || nextMon() }), lvset: v => { S.ov.date = v; drawOv(); },
  golive: () => { const p = prog(), d = S.ov.date; put('prog', { id: p?.id || 'r' + Date.now().toString(36), start: d, on: true }); S.ov = null; S.tab = 'today'; S.day = today() >= d ? today() : d; draw(); toast(`Off season is live from ${nice(d)}`); },
  end: () => show({ t: 'ask', q: 'End this program?', b: 'It leaves your schedule. Sessions you finished stay in Progress, and you can set it live again with a new date.', btns: [['End program', 'endok', ''], ['Keep going', 'close', '']] }),
  endok: () => { put('prog', { ...G('prog'), on: false }); S.ov = null; draw(); toast('Program ended'); },
  form: v => { const a = G('add_' + v); show({ t: 'form', id: v, f: newForm(a) }); },
  fab: () => menu(!menuOn), add: v => { const d = menuDate; menu(false); show({ t: 'form', id: '', f: newForm({ type: v, title: TYPES[v], ...(d ? { date: d } : {}) }) }); },
  pk: v => { if (K?.id === v) return closePk(true); const d = pkDef(v); K = { id: v, m: (d.val || today()).slice(0, 8) + '01' }; $('#' + v).setAttribute('aria-expanded', true); drawPk(true); },
  pkm: v => { const [y, m] = K.m.split('-').map(Number); K.m = ds(new Date(y, m - 1 + +v, 1)); drawPk(); $(`#pk [data-v="${v}"]`)?.focus(); },
  pkset: v => { const id = K.id; pkDef(id).set(v); closePk(); drawOv(); $('#' + id)?.focus({ preventScroll: true }); },
  pkt: v => { const d = pkDef(K.id), t = T12(d.val); if (!d.val) t.m = 0; if (v[0] === 'p') t.p = v.slice(1); else t[v[0]] = +v.slice(1); d.set(`${String(t.h % 12 + (t.p === 'PM' ? 12 : 0)).padStart(2, '0')}:${String(t.m).padStart(2, '0')}`); drawOv(); $('#' + K.id).setAttribute('aria-expanded', true); drawPk(); $(`#pk [data-v="${v}"]`)?.focus({ preventScroll: true }); },
  pkx: () => closePk(true),
  addref: v => { const s = tpl(v); show({ t: 'form', id: '', f: newForm({ type: s.type, title: s.title, ref: v, }) }); },
  now: v => { const s = tpl(v), id = 'x' + Date.now().toString(36); put('add_' + id, { type: s.type, title: s.title, ref: v, date: today(), time: '', note: '' }); awake(); openPlay(`a-${id}-${today()}`); drawMain(); },
  noface: () => { drop('me'); S.ov = S.ov?.back || null; draw(); },
  tabx: v => { S.ov = null; drawOv(); A.tab(v); },
  fsave: () => { const { f, id } = S.ov; if (!f.title.trim()) return toast('Give it a name'); if (!/^\d{4}-\d\d-\d\d$/.test(f.date)) return toast('Pick a date'); const old = id && G('add_' + id); put('add_' + (id || 'x' + Date.now().toString(36)), { ...f, title: f.title.trim(), ex: old?.ex || [] }); S.ov = null; seeDay(f.date); S.tab = f.date === today() ? 'today' : 'plan'; draw(); toast(id ? 'Saved' : 'Added to your schedule'); },
  rm: v => { const s = find(v), a = G('add_' + s.add); show({ t: 'ask', q: `Remove ${s.title}?`, b: a.every ? 'This session repeats every week.' : 'It leaves your schedule.', btns: a.every ? [['Only this day', 'rm1', v], ['Every week', 'rmall', s.add]] : [['Remove', 'rmall', s.add], ['Keep it', 'close', '']] }); },
  rm1: v => { const id = v.slice(2, -11), a = G('add_' + id); put('add_' + id, { ...a, ex: [...(a.ex || []), v.slice(-10)] }); S.ov = null; draw(); }, rmall: v => { drop('add_' + v); S.ov = null; draw(); toast('Removed'); },
  clear: v => show({ t: 'ask', q: 'Clear this log?', b: 'The sets, times and notes you saved for this session are deleted.', btns: [['Clear log', 'clearok', v], ['Keep it', 'open', v]] }), clearok: v => { drop('log_' + v); S.ov = null; draw(); },
  start: v => { awake(); openPlay(v); }, finish: v => { if (done(v)) return openPlay(v); const had = log(v); ensure(find(v)); if (!had) edit(v, l => { l.quick = 1; }); finish(v, true); },
  exopen: v => { S.ov.x = S.ov.x === v ? null : v; drawOv(); },
  // ticking a set ticks the ones before it; unticking a set also unticks the ones after it
  set: v => { awake(); const [id, n] = v.split(':'), key = S.ov.key, s = find(key), p = item(id), i = +n, was = setsOf(log(key), p)[i].ok; let left = 0;
    edit(key, l => { const a = setsOf(l, p); if (was) { a.slice(i).forEach(x => { x.ok = false; }); reopen(l); } else for (let k = 0; k <= i; k++) tick(s, p, a, k); keepSets(l, p, a); left = a.filter(q => !q.ok).length; });
    T = !was && p.k === 'lift' && !allDone(s, log(key)) ? { end: Date.now() + p.rest * 1000 } : null; drawOv(); if (!was && !left && p.k === 'lift') toast('Exercise complete'); },
  addset: v => { const p = item(v); edit(S.ov.key, l => { keepSets(l, p, [...setsOf(l, p), {}]); reopen(l); }); drawOv(); },
  hold: v => { awake(); T = { end: Date.now() + v * 1000, hold: 1 }; tickAll(); }, more: () => { if (T) { T.end += 15000; T.b = 0; tickAll(); } }, stop: () => { T = null; tickAll(); },
  save: () => finish(S.ov.key), complete: () => finish(S.ov.key, true),
  cplay: () => { awake(); if (C.on) { C.acc += (Date.now() - C.t0) / 1000; C.on = false; } else { if (clockNow().i >= C.segs.length) { C.acc = 0; C.seg = null; } C.t0 = Date.now(); C.on = true; } drawClock(1); },
  cskip: () => { const { i } = clockNow(); C.acc = segStart(i + 1) + .001; C.t0 = Date.now(); drawClock(1); }, cprev: () => { const { i, e } = clockNow(); C.acc = segStart(e > 2 ? i : Math.max(0, i - 1)); C.t0 = Date.now(); C.seg = null; drawClock(1); }, creset: () => { C = null; drawClock(1); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (K && !e.target.closest('#pk')) { const same = b?.dataset.a === 'pk' && b.dataset.v === K.id; closePk(same); if (same || !b) return; }
  if (menuOn && !e.target.closest('#fm') && b?.dataset.a !== 'fab') return menu(false);
  if (b) return A[b.dataset.a](b.dataset.v);
  if (e.target.id === 'ov' && S.ov?.t !== 'play' && S.ov?.t !== 'form') A.close();
});
addEventListener('resize', () => { if (K) drawPk(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (K) closePk(true); else if (menuOn) { menu(false); $('#fab').focus(); } else if (S.ov) A.close(); }
  const box = e.target.closest?.('#pk .pcal,#pk .plist,#pk .pcol,#fm'), st = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (box && st) { e.preventDefault(); const l = [...box.querySelectorAll('button')], cal = box.classList.contains('pcal'); if (box.classList.contains('pcol') && /Left|Right/.test(e.key)) { const c = st > 0 ? box.nextElementSibling : box.previousElementSibling; (c?.querySelector('.on') || c?.querySelector('button'))?.focus(); } else l[l.indexOf(document.activeElement) + st * (cal && /Up|Down/.test(e.key) ? 7 : 1)]?.focus(); }
  if (e.target.id === 'car' && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); A.car(e.key === 'ArrowLeft' ? -1 : 1); } });
document.addEventListener('change', e => { if (e.target.id === 'face' && e.target.files[0]) openCrop(e.target.files[0]); });
document.addEventListener('input', e => {
  const d = e.target.dataset, v = e.target.value;
  if (d.s) { const p = item(d.p), n = num(v); edit(S.ov.key, l => { const a = setsOf(l, p); a[d.i][d.s] = n; l.x[p.id] = { sets: a }; }); }
  if (d.f) S.ov.f[d.f] = v;
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (C?.on) awake(); tickAll(); } });
let lastDay = today(); setInterval(() => { if (today() !== lastDay) { if (S.day === lastDay) S.day = today(); lastDay = today(); if (!S.ov) drawMain(); } }, 30000);
const route = () => { const h = location.hash.slice(1); if ((TABS[h] || h === 'program' || h === 'progress') && h !== S.tab) { S.tab = h; drawMain(); } };
addEventListener('hashchange', route);
window.claude?.hot?.snapshot?.(() => ({ S: JSON.parse(JSON.stringify(S)) }));
/* ---------- bottom nav glass ---------- */
// Draws a lens map the size of the element: flat in the middle, bending the page behind it near the rim.
function lens(id, el) {
  const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return '';
  const c = document.createElement('canvas'), x = c.getContext('2d'), r = h / 2, rim = 20; c.width = w; c.height = h;
  const d = x.createImageData(w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const px = i + .5, py = j + .5, dx = px - Math.min(Math.max(px, r), w - r), dy = py - r, l = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, Math.max(0, 1 - (r - l) / rim)) ** 2, o = (j * w + i) * 4;
    d.data[o] = 128 - dx / l * k * 127; d.data[o + 1] = 128 - dy / l * k * 127; d.data[o + 2] = 128; d.data[o + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="45" xChannelSelector="R" yChannelSelector="G"/></filter>`;
}
function glass() {
  // Only Chromium browsers can bend a backdrop; Safari and Firefox keep the blur, rim light and stroke from the stylesheet.
  if (!navigator.userAgentData) return;
  const p = $('.pill'), f = $('#fab'); if (!p || !f) return;
  let s = $('#lens'); if (!s) { document.body.insertAdjacentHTML('beforeend', '<svg id="lens" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>'); s = $('#lens'); }
  s.innerHTML = lens('lp', p) + lens('lf', f);
  $('#nav').style.cssText = '--bend:url(#lp);--gb:5px'; f.style.cssText = '--bend:url(#lf);--gb:5px';
}
$('#main').addEventListener('scroll', e => { if (!STILL()) $('#app').style.setProperty('--ga', 315 + e.target.scrollTop * .3 + 'deg'); }, { passive: true });
addEventListener('resize', glass);

const boot = d => { if (d?.S) Object.assign(S, d.S); route(); draw(); glass(); Promise.resolve().then(connect).catch(() => { }).finally(() => window.appFace()); };
window.claude?.hot?.ready ? claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
