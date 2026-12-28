/* Team sign-up (email, first and last name; no password), progress sync and admin list.
   Kept separate from app.js so the existing screens and saved data keys are untouched. */
(() => {
  const ADMIN_EMAIL = 'jrdnsnell@gmail.com'; // set to the admin's email address (lower case)
  const TEAM = 'data/team';

  const css = `
#jn,#ad{position:fixed;inset:0;z-index:20;background:#070909;color:#fff;font:16px/1.45 Archivo,system-ui,sans-serif;overflow-y:auto}
#jn[hidden],#ad[hidden]{display:none}
#jn.jout{animation:jfade .4s ease reverse both;pointer-events:none}
.jw{width:min(480px,calc(100% - 32px));margin:0 auto;padding:48px 0 40px;display:grid;gap:16px;align-content:start}
.jw h1{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:34px;line-height:1.05;margin:0}
.jw h2{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:24px;line-height:1.1;margin:0}
.jw p{margin:0;color:#a3adab;font-size:15px}
.jw label{display:grid;gap:6px;font-size:14px;color:#a3adab}
.jw input{width:100%;min-height:52px;background:#212727;border:1px solid #2a3131;border-radius:12px;padding:10px 14px;color:#fff;font:inherit;font-size:16px}
.jw button{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0 24px;line-height:1;min-height:52px;border-radius:99px;background:#dfff00;color:#0c0e00;font-weight:800;font-size:15px;text-transform:uppercase;border:0;cursor:pointer;font-family:inherit}
.jw button:disabled{opacity:.55;cursor:default}
.jw .err{color:#ff8a8a;font-size:14px;min-height:1em}
.jw table{width:100%;border-collapse:collapse;font-size:14px}
.jw th,.jw td{text-align:left;padding:10px 6px 10px 0;border-top:1px solid #2a3131;font-weight:400;vertical-align:top}
.jw th{color:#a3adab;font-size:13px;border:0}
.jw .tot{color:#dfff00;font-weight:800}
#jn [hidden]{display:none!important}
.jst{position:fixed;inset:0}
.jld{display:grid;place-items:center;background:#000}
.jlogo{width:96px;color:#dfff00;animation:jin 1s cubic-bezier(.2,.8,.2,1) both}
.jlogo svg{width:100%;height:auto;display:block}
@keyframes jin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes jfade{from{opacity:0}to{opacity:1}}
.jbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:jfade .9s ease both}
.jov{position:absolute;inset:0;background:linear-gradient(#0709094d 0%,transparent 30%,#070909 88%)}
.jtop{position:absolute;top:calc(22px + env(safe-area-inset-top,0px));left:22px;width:30px;color:#fff;animation:jfade .7s .2s ease both}
.jtop svg{width:100%;display:block}
.jhero{position:absolute;inset:0;display:grid;align-content:end;gap:14px;padding:24px 22px calc(36px + env(safe-area-inset-bottom,0px));animation:jfade .7s .15s ease both}
.jhero h1{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:clamp(34px,9vw,52px);line-height:1.02;margin:0;color:#fff}
.jhero p{margin:0;color:#d5dddb;font-size:16px}
.jhero button{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0 24px;line-height:1;min-height:56px;border-radius:99px;background:#dfff00;color:#0c0e00;font-weight:800;font-size:16px;text-transform:uppercase;border:0;cursor:pointer;font-family:inherit;margin-top:6px}`;

  const LOGO = '<svg viewBox="0 0 578 605" aria-hidden="true"><path fill="currentColor" d="M565.736 114.395C573.166 117.511 578 124.781 578 132.838V262.312C578 273.357 569.046 282.312 558 282.312H459.964C438.128 282.312 432.093 312.312 452.23 320.756L565.734 368.349C573.165 371.465 578 378.735 578 386.793V584.312C578 595.357 569.046 604.312 558 604.312H20C8.95429 604.312 0 595.357 0 584.312V386.793C0 378.735 4.83534 371.465 12.2662 368.349L125.77 320.756C145.907 312.312 139.872 282.312 118.036 282.312H20C8.9543 282.312 0 273.357 0 262.312V132.838C0 124.781 4.83415 117.511 12.2636 114.395L281.264 1.55671C286.212 -0.519136 291.788 -0.519127 296.736 1.55672L565.736 114.395Z"/></svg>';
  // intro: centred logo loads in, then a full image screen with logo and text, then the sign-up form
  const intro = `<div class="jst jld" id="jsl"><div class="jlogo">${LOGO}</div></div>
<div class="jst" id="jsh" hidden><picture><source media="(min-width:900px)" srcset="bg/off-w.webp"><img class="jbg" src="bg/off.webp" alt=""></picture><div class="jov"></div>
<div class="jtop">${LOGO}</div>
<div class="jhero"><h1>Your off season starts here</h1><p>Sign up to get your six-week plan and track every session.</p><button id="jgo" type="button">Get started</button></div></div>`;
  const form = `<div class="jw" id="jsf" hidden>
<h1>Join the team</h1>
<p>Enter your details to start tracking your progress. No password needed.</p>
<label>Email<input id="jE" type="email" autocomplete="email"></label>
<label>First name<input id="jF" autocomplete="given-name"></label>
<label>Last name<input id="jL" autocomplete="family-name"></label>
<p class="err" id="jX"></p>
<button id="jB" type="button">Continue</button>
</div>`;

  const gateHtml = `<div class="jw" id="adg">
<h2>Admin</h2>
<p>Enter the admin email to view team progress.</p>
<label>Admin email<input id="aE" type="email" autocomplete="off"></label>
<p class="err" id="aX"></p>
<button id="aB" type="button">View progress</button>
</div>`;

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const shortDate = s => s ? new Date(s + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '—';
  const joinedDate = t => t ? new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';

  let db = null, teamCol = null, uid = null, profile = null, team = null, adminOK = false, lastSent = '';

  // keep a copy of the profile in this browser so settings can show it
  const persist = () => { try { localStorage.setItem('tm-profile', JSON.stringify(profile)); } catch { } };

  // name and email edited in Settings
  document.addEventListener('change', async e => {
    const k = e.target.dataset?.pf;
    if (!k || !profile) return;
    const v = e.target.value.trim();
    if (k === 'email' && !okEmail(v.toLowerCase())) { e.target.value = profile.email || ''; return; }
    if ((k === 'firstName' || k === 'lastName') && !v) { e.target.value = profile[k === 'firstName' ? 'firstName' : 'lastName'] || ''; return; }
    profile = { ...profile, [k]: k === 'email' ? v.toLowerCase() : v };
    persist();
    if (teamCol) { try { await syncProgress(true); } catch { } }
  });

  // Reads this person's sessions from the app's local copy (the app stores them under hcfc-<id>).
  function progress() {
    let last = null;
    try { last = JSON.parse(localStorage.getItem('hcfc-last')); } catch { }
    let mem = {};
    try { mem = JSON.parse(localStorage.getItem('hcfc-' + (last || uid)))?.mem || {}; } catch { }
    let done = 0, lastSession = '';
    for (const k in mem) {
      const d = mem[k];
      if (!k.startsWith('log_') || d.del || d.v?.st !== 'done') continue;
      done++;
      if (d.v.d && d.v.d > lastSession) lastSession = d.v.d;
    }
    return { done, lastSession };
  }

  async function syncProgress(force) {
    if (!teamCol || !profile) return;
    const p = progress();
    const key = p.done + '|' + p.lastSession;
    if (!force && key === lastSent) return;
    lastSent = key;
    profile = { ...profile, done: p.done, lastSession: p.lastSession, at: Date.now() };
    await teamCol.doc(uid).set(profile);
  }

  // The logo load-in plays on every open. Afterwards new visitors see the intro screen,
  // and returning players go straight to the app with their saved progress.
  let splashDone = false, outT = null;
  function startSplash() {
    const j = $('#jn');
    j.hidden = false;
    $('#jsl').hidden = false; $('#jsh').hidden = true; $('#jsf').hidden = true;
    setTimeout(() => { splashDone = true; route(); }, 1800);
  }

  function showJoin(show) {
    const j = $('#jn');
    if (!j) return;
    clearTimeout(outT);
    j.classList.remove('jout');
    if (show) {
      if (!$('#jsl').hidden) { $('#jsl').hidden = true; $('#jsh').hidden = false; }
      j.hidden = false;
    } else if (!j.hidden) {
      j.classList.add('jout');
      outT = setTimeout(() => { j.hidden = true; j.classList.remove('jout'); }, 400);
    }
  }

  function gate() {
    const w = $('#ad');
    if (adminOK) return renderTable();
    w.innerHTML = gateHtml;
    $('#aB').onclick = () => {
      const e = $('#aE').value.trim().toLowerCase();
      if (!ADMIN_EMAIL) { $('#aX').textContent = 'Admin email is not set yet.'; return; }
      if (e !== ADMIN_EMAIL.toLowerCase()) { $('#aX').textContent = 'That email does not have admin access.'; return; }
      adminOK = true;
      renderTable();
    };
  }

  function renderTable() {
    const w = $('#ad');
    if (!team) { w.innerHTML = '<div class="jw"><p>Loading…</p></div>'; return; }
    const rows = team.slice().sort((a, b) => ((a.firstName || '') + ' ' + (a.lastName || '')).localeCompare((b.firstName || '') + ' ' + (b.lastName || '')));
    const body = rows.map(r => `<tr><td>${esc(r.firstName)} ${esc(r.lastName)}</td><td>${esc(r.email)}</td><td>${r.done ?? 0}</td><td>${shortDate(r.lastSession)}</td><td>${joinedDate(r.joined)}</td></tr>`).join('');
    w.innerHTML = `<div class="jw">
<h2>Team progress</h2>
<p class="tot">${rows.length} ${rows.length === 1 ? 'player' : 'players'}</p>
<table><thead><tr><th>Name</th><th>Email</th><th>Sessions</th><th>Last session</th><th>Joined</th></tr></thead>
<tbody>${body || '<tr><td colspan="5">No one has joined yet.</td></tr>'}</tbody></table>
</div>`;
  }

  function route() {
    const admin = location.hash === '#admin';
    $('#ad').hidden = !admin;
    if (admin) { clearTimeout(outT); $('#jn').hidden = true; gate(); }
    else if (splashDone && team !== null) showJoin(!profile);
  }

  async function submit() {
    const btn = $('#jB'), err = $('#jX');
    const email = $('#jE').value.trim().toLowerCase();
    const first = $('#jF').value.trim(), last = $('#jL').value.trim();
    if (!okEmail(email)) return err.textContent = 'Enter a valid email address.';
    if (!first || !last) return err.textContent = 'Enter your first and last name.';
    err.textContent = '';
    btn.disabled = true;
    try {
      profile = { email, firstName: first, lastName: last, joined: Date.now() };
      if (teamCol) await syncProgress(true);
      else localStorage.setItem('tm-profile', JSON.stringify(profile));
      showJoin(false);
    } catch {
      profile = null;
      err.textContent = 'Could not save. Check your connection and try again.';
      btn.disabled = false;
    }
  }

  // Anonymous visitors (e.g. a private window) get a per-browser id so sign-up still shows.
  function localId() {
    try {
      let v = localStorage.getItem('tm-id');
      if (!v) { v = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem('tm-id', v); }
      return v;
    } catch { return 'p' + Math.random().toString(36).slice(2, 10); }
  }

  async function start() {
    let d = null, id = null;
    try {
      if (window.claude?.use) {
        const [db0, user] = await Promise.all([claude.use('db'), claude.use('user')]);
        d = db0;
        id = user ? await user.id() : null;
      }
    } catch { }
    uid = id || localId();
    if (!d) { // no shared database here: keep the profile in this browser only
      team = [];
      try { profile = JSON.parse(localStorage.getItem('tm-profile')) || null; } catch { profile = null; }
      route();
      return;
    }
    db = d;
    teamCol = db.collection(TEAM);
    teamCol.onSnapshot(s => {
      if (s.metadata?.fromCache && !s.docs.length) return;
      team = s.docs.map(x => ({ id: x.id, ...x.data() })).filter(x => x && x.email);
      profile = team.find(x => x.id === uid) || null;
      if (profile) { delete profile.id; persist(); }
      route();
      if (profile) syncProgress(false);
    }, () => {
      team = team || [];
      route();
    });
    setInterval(() => syncProgress(false), 30000);
  }

  // Testing helper for the admin: forget this sign-up so onboarding shows again.
  // Workouts and program are kept and sync back after signing up again.
  window.tmAdmin = () => !!ADMIN_EMAIL && profile?.email === ADMIN_EMAIL.toLowerCase();
  window.tmReset = async () => {
    const id = uid;
    profile = null; lastSent = '';
    try { if (teamCol && id) await teamCol.doc(id).delete(); } catch { }
    try { localStorage.removeItem('tm-profile'); localStorage.removeItem('tm-id'); } catch { }
    location.hash = '';
    location.reload();
  };

  function mount() {
    const st = document.createElement('style');
    st.textContent = css;
    document.head.append(st);
    const j = document.createElement('div');
    j.id = 'jn'; j.hidden = true; j.innerHTML = intro + form;
    document.body.append(j);
    const a = document.createElement('div');
    a.id = 'ad'; a.hidden = true;
    document.body.append(a);
    $('#jgo').onclick = () => { $('#jsh').hidden = true; $('#jsf').hidden = false; };
    $('#jB').onclick = submit;
    $('#jL').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    addEventListener('hashchange', route);
    if (location.hash !== '#admin') startSplash();
    else setTimeout(() => { splashDone = true; }, 0);
    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
