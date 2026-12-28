/* Team sign-up and log-in (email, first and last name; no password) and progress sync.
   Kept separate from app.js so the existing screens and saved data keys are untouched. */
(() => {
  const TEAM = 'data/team';

  const css = `
#jn{position:fixed;inset:0;z-index:20;background:#070909;color:#fff;font:16px/1.45 Archivo,system-ui,sans-serif;overflow-y:auto}
#jn[hidden]{display:none}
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
.jhero .jalt,.jw .jalt{background:transparent;color:#fff;border:1px solid #ffffff59}
.jhero .jalt{margin-top:0}
.jw .jbk{justify-self:start;width:auto;min-height:44px;padding:0 4px;margin:-12px 0 0 -4px;background:none;color:#a3adab;font-size:14px;text-transform:none;font-weight:600}
.jw label.jalt{position:relative;display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:99px;font-weight:800;font-size:15px;text-transform:uppercase;color:#fff;cursor:pointer}
.jw label.jalt input{position:absolute;inset:0;opacity:0;min-height:0;cursor:pointer;padding:0;border:0}
.jw label.jalt:focus-within{outline:3px solid #fff;outline-offset:2px}
.jav{justify-self:center;width:128px;height:128px;margin:8px 0}
.jav .av{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.jgrow{display:grid;gap:16px;animation:jfade .35s ease both}
.jhero button{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0 24px;line-height:1;min-height:56px;border-radius:99px;background:#dfff00;color:#0c0e00;font-weight:800;font-size:16px;text-transform:uppercase;border:0;cursor:pointer;font-family:inherit;margin-top:6px}`;

  const LOGO = '<svg viewBox="0 0 578 605" aria-hidden="true"><path fill="currentColor" d="M565.736 114.395C573.166 117.511 578 124.781 578 132.838V262.312C578 273.357 569.046 282.312 558 282.312H459.964C438.128 282.312 432.093 312.312 452.23 320.756L565.734 368.349C573.165 371.465 578 378.735 578 386.793V584.312C578 595.357 569.046 604.312 558 604.312H20C8.95429 604.312 0 595.357 0 584.312V386.793C0 378.735 4.83534 371.465 12.2662 368.349L125.77 320.756C145.907 312.312 139.872 282.312 118.036 282.312H20C8.9543 282.312 0 273.357 0 262.312V132.838C0 124.781 4.83415 117.511 12.2636 114.395L281.264 1.55671C286.212 -0.519136 291.788 -0.519127 296.736 1.55672L565.736 114.395Z"/></svg>';
  // intro: centred logo loads in, then a full image screen with logo and text, then the sign-up form
  const intro = `<div class="jst jld" id="jsl"><div class="jlogo">${LOGO}</div></div>
<div class="jst" id="jsh" hidden><picture><source media="(min-width:900px)" srcset="bg/off-w.webp"><img class="jbg" src="bg/off.webp" alt=""></picture><div class="jov"></div>
<div class="jtop">${LOGO}</div>
<div class="jhero"><h1>Your off season starts here</h1><p>Sign up to get your six-week plan and track every session.</p><button id="jgo" type="button">Get started</button><button id="jlog" class="jalt" type="button">Log back in</button></div></div>`;
  // one form for both paths: new players see every field; returning players start with email only
  const form = `<div class="jw" id="jsf" hidden>
<button class="jbk" id="jbk" type="button">‹ Back</button>
<h1 id="jT">Join the team</h1>
<p id="jP">Enter your details to start tracking your progress. No password needed.</p>
<label>Email<input id="jE" type="email" autocomplete="email"></label>
<div class="jgrow" id="jN"><label>First name<input id="jF" autocomplete="given-name"></label>
<label>Last name<input id="jL" autocomplete="family-name"></label></div>
<p class="err" id="jX"></p>
<button id="jB" type="button">Continue</button>
</div>
<div class="jw" id="jsp" hidden>
<button class="jbk" id="jbk2" type="button">‹ Back</button>
<h1>Add a profile photo</h1>
<p>Help your coach and team spot you. You can change it any time in Settings.</p>
<div class="jav" id="jA"></div>
<label class="jalt"><span id="jIt">Add photo</span><input id="jI" type="file" accept="image/*"></label>
<p class="err" id="jY"></p>
<button id="jC" type="button">Continue</button>
</div>`;

  const $ = s => document.querySelector(s);
  const okEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  // baseId: this viewer's own id. acct: the account this device is signed in to (tm-acct overrides
  // baseId after logging back in to another account). app.js reads progress from the same account.
  let db = null, teamCol = null, baseId = null, acct = null, loadedAcct = null, profile = null, team = null, lastSent = '';
  const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
  const signedOut = () => !!ls('tm-out');

  // keep a copy of the profile in this browser so settings and the avatar can show it
  const persist = () => ls('tm-profile', profile);
  // without the shared database, accounts are kept in this browser only
  const localAccts = () => ls('tm-accts') || {};
  const accounts = () => teamCol ? (team || []) : Object.entries(localAccts()).map(([id, v]) => ({ id, ...v }));
  const byEmail = e => accounts().find(x => (x.email || '').toLowerCase() === e);
  async function saveAccount(id, prof) {
    if (teamCol) await teamCol.doc(id).set(prof);
    else ls('tm-accts', { ...localAccts(), [id]: prof });
  }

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
    const mem = ls('hcfc-' + acct)?.mem || {};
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
    await teamCol.doc(acct).set(profile);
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

  function route() {
    if (splashDone && team !== null) showJoin(!profile);
  }

  // ---- sign-up and log-in flow ----
  let mode = 'new', pending = null, photo = '';
  const err = m => { $('#jX').textContent = m || ''; };
  function openForm(m) {
    mode = m; err('');
    $('#jsh').hidden = true; $('#jsp').hidden = true; $('#jsf').hidden = false;
    $('#jT').textContent = m === 'new' ? 'Join the team' : 'Welcome back';
    $('#jP').textContent = m === 'new' ? 'Enter your details to start tracking your progress. No password needed.' : 'Enter the email you signed up with and we will bring back your progress.';
    $('#jN').hidden = m !== 'new';
    $('#jB').disabled = false;
    $('#jE').focus({ preventScroll: true });
  }
  function back() { $('#jsf').hidden = true; $('#jsp').hidden = true; $('#jsh').hidden = false; }

  // sign this device in to an account; reload when the progress lives under a different account
  async function signIn(id, prof) {
    ls('tm-out', null);
    ls('tm-acct', id === baseId ? null : id);
    acct = id; profile = { ...prof }; delete profile.id; persist();
    if (id !== loadedAcct) { location.reload(); return; }
    if (teamCol) { try { await syncProgress(true); } catch { } }
    window.appFace?.(); window.appRefresh?.();
    showJoin(false);
  }

  async function submit() {
    const btn = $('#jB');
    const email = $('#jE').value.trim().toLowerCase();
    if (!okEmail(email)) return err('Enter a valid email address.');
    const found = byEmail(email);
    if (found) { // already signed up: log straight back in
      err(''); btn.disabled = true;
      try { await signIn(found.id, found); } catch { btn.disabled = false; err('Could not log in. Check your connection and try again.'); }
      return;
    }
    if ($('#jN').hidden) { // returning path, email not found: open the sign-up fields, keep the email
      $('#jT').textContent = 'Join the team';
      $('#jP').textContent = 'We could not find an account with that email. Add your name to create one.';
      $('#jN').hidden = false; err('');
      $('#jF').focus();
      return;
    }
    const first = $('#jF').value.trim(), last = $('#jL').value.trim();
    if (!first || !last) return err('Enter your first and last name.');
    err('');
    pending = { email, firstName: first, lastName: last };
    showPhoto();
  }

  function showPhoto() {
    $('#jsf').hidden = true; $('#jsp').hidden = false; $('#jY').textContent = ''; $('#jC').disabled = false;
    $('#jA').innerHTML = photo ? `<img class="av" src="${photo}" alt="Your profile photo">` : (window.initialsAvatar?.(pending.firstName, pending.lastName) || '');
    $('#jIt').textContent = photo ? 'Change photo' : 'Add photo';
  }
  async function pickPhoto(file) {
    try {
      const b = await createImageBitmap(file), n = Math.min(b.width, b.height), c = document.createElement('canvas');
      c.width = c.height = 192; c.getContext('2d').drawImage(b, (b.width - n) / 2, (b.height - n) / 2, n, n, 0, 0, 192, 192);
      photo = c.toDataURL('image/jpeg', .82); showPhoto();
    } catch { $('#jY').textContent = 'That file could not be read as a photo.'; }
  }
  async function finish() {
    const btn = $('#jC'); btn.disabled = true;
    // a new account gets its own id unless this viewer's id has no account yet
    const id = accounts().some(x => x.id === baseId) ? 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) : baseId;
    const prof = { ...pending, joined: Date.now() };
    try {
      if (photo) ls('tm-face', photo);
      await saveAccount(id, prof);
      await signIn(id, prof);
    } catch {
      ls('tm-face', null);
      $('#jY').textContent = 'Could not save. Check your connection and try again.';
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
    baseId = id || localId();
    acct = loadedAcct = ls('tm-acct') || baseId;
    if (!d) { // no shared database here: keep accounts in this browser only
      team = [];
      const old = ls('tm-profile'), a = localAccts();
      if (old?.email && !Object.keys(a).length) ls('tm-accts', { [acct]: old }); // profile saved before accounts existed
      profile = signedOut() ? null : localAccts()[acct] || null;
      route();
      return;
    }
    db = d;
    teamCol = db.collection(TEAM);
    teamCol.onSnapshot(s => {
      if (s.metadata?.fromCache && !s.docs.length) return;
      team = s.docs.map(x => ({ id: x.id, ...x.data() })).filter(x => x && x.email);
      profile = signedOut() ? null : team.find(x => x.id === acct) || null;
      if (profile) { delete profile.id; persist(); }
      route();
      if (profile) syncProgress(false);
    }, () => {
      team = team || [];
      route();
    });
    setInterval(() => syncProgress(false), 30000);
  }

  // Reset in Settings: sign this device out so onboarding shows again.
  // The account and its progress stay saved, so Log back in with the same email restores them.
  window.tmReset = () => {
    ls('tm-out', 1); ls('tm-acct', null); ls('tm-profile', null); ls('tm-face', null);
    location.reload();
  };

  function mount() {
    const st = document.createElement('style');
    st.textContent = css;
    document.head.append(st);
    const j = document.createElement('div');
    j.id = 'jn'; j.hidden = true; j.innerHTML = intro + form;
    document.body.append(j);
    $('#jgo').onclick = () => openForm('new');
    $('#jlog').onclick = () => openForm('login');
    $('#jbk').onclick = back;
    $('#jbk2').onclick = () => { $('#jsp').hidden = true; $('#jsf').hidden = false; };
    $('#jB').onclick = submit;
    $('#jC').onclick = finish;
    $('#jI').addEventListener('change', e => { if (e.target.files[0]) pickPhoto(e.target.files[0]); e.target.value = ''; });
    $('#jsf').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') submit(); });
    startSplash();
    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
