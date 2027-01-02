/* Team sign-up and log-in (email, first and last name; no password) and progress sync.
   Kept separate from app.js so the existing screens and saved data keys are untouched. */
(() => {

  const css = `
#jn{position:fixed;inset:0;z-index:20;background:#070909;color:#fff;font:var(--t-md)/1.45 Archivo,system-ui,sans-serif;overflow-y:auto}
#jn[hidden]{display:none}
#jn.jout{animation:jfade .4s ease reverse both;pointer-events:none}
.jw{width:min(480px,calc(100% - 32px));margin:0 auto;padding:48px 0 40px;display:grid;gap:16px;align-content:start}
.jw h1{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:var(--t-display);line-height:1.05;margin:0}
.jw h2{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:var(--t-lg);line-height:1.1;margin:0}
.jw p{margin:0;color:#a3adab;font-size:var(--t-sm)}
.jw label{display:grid;gap:6px;font-size:var(--t-xs);color:#a3adab}
.jw input{width:100%;min-height:52px;background:#212727;border:1px solid #2a3131;border-radius:12px;padding:10px 14px;color:#fff;font:inherit;font-size:var(--t-md)}
.jw button{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0 24px;line-height:1;min-height:52px;border-radius:99px;background:#78f0d2;color:#00120d;font-weight:800;font-size:var(--t-sm);text-transform:uppercase;border:0;cursor:pointer;font-family:inherit}
.jw button:disabled{opacity:.55;cursor:default}
.jw .err{color:#ff8a8a;font-size:var(--t-xs);min-height:1em}
#jn [hidden]{display:none!important}
.jst{position:fixed;inset:0}
.jld{display:grid;place-items:center;background:#000}
.jlogo{width:96px;animation:jin 1s cubic-bezier(.2,.8,.2,1) both}
.jlogo svg{width:100%;height:auto;display:block}
.jgr{transform-origin:289px 302.5px;animation:jflow 1.4s linear both}
.jfl{fill:#78f0d2;animation:jsnap 1.4s step-end both}
@keyframes jflow{from{transform:translate(170px,-120px) rotate(-70deg)}35%{transform:translate(-150px,-130px) rotate(10deg)}70%{transform:translate(-120px,150px) rotate(95deg)}to{transform:translate(160px,90px) rotate(170deg)}}
@keyframes jsnap{from{opacity:0}to{opacity:1}}
@keyframes jin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes jfade{from{opacity:0}to{opacity:1}}
.jbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:jfade .9s ease both}
.jov{position:absolute;inset:0;background:linear-gradient(#0709094d 0%,transparent 30%,#070909 88%)}
.jtop{position:absolute;top:calc(22px + env(safe-area-inset-top,0px));left:22px;width:30px;color:#fff;animation:jfade .7s .2s ease both}
.jtop svg{width:100%;display:block}
.jhero{position:absolute;inset:0;display:grid;align-content:end;gap:14px;padding:24px 22px calc(36px + env(safe-area-inset-bottom,0px));animation:jfade .7s .15s ease both}
.jhero h1{font-stretch:125%;font-weight:900;text-transform:uppercase;font-size:var(--t-display);line-height:1.02;margin:0;color:#fff}
.jhero p{margin:0;color:#d5dddb;font-size:var(--t-sm)}
.jhero .jalt,.jw .jalt{background:transparent;color:#fff;border:1px solid #ffffff59}
.jhero .jalt{margin-top:0}
.jw .jbk{justify-self:start;width:auto;min-height:44px;padding:0 4px;margin:-12px 0 0 -4px;background:none;color:#a3adab;font-size:var(--t-sm);text-transform:none;font-weight:600}
.jw label.jalt{position:relative;display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:99px;font-weight:800;font-size:var(--t-sm);text-transform:uppercase;color:#fff;cursor:pointer}
.jw label.jalt input{position:absolute;inset:0;opacity:0;min-height:0;cursor:pointer;padding:0;border:0}
.jw label.jalt:focus-within{outline:3px solid #fff;outline-offset:2px}
.jav{justify-self:center;width:128px;height:128px;margin:8px 0}
.jav .av{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.jgrow{display:grid;gap:16px;animation:jfade .35s ease both}
.jhero button{display:flex;align-items:center;justify-content:center;text-align:center;width:100%;padding:0 24px;line-height:1;min-height:56px;border-radius:99px;background:#78f0d2;color:#00120d;font-weight:800;font-size:var(--t-sm);text-transform:uppercase;border:0;cursor:pointer;font-family:inherit;margin-top:6px}`;

  const LOGO = '<svg viewBox="0 0 578 605" aria-hidden="true"><path fill="currentColor" d="M565.736 114.395C573.166 117.511 578 124.781 578 132.838V262.312C578 273.357 569.046 282.312 558 282.312H459.964C438.128 282.312 432.093 312.312 452.23 320.756L565.734 368.349C573.165 371.465 578 378.735 578 386.793V584.312C578 595.357 569.046 604.312 558 604.312H20C8.95429 604.312 0 595.357 0 584.312V386.793C0 378.735 4.83534 371.465 12.2662 368.349L125.77 320.756C145.907 312.312 139.872 282.312 118.036 282.312H20C8.9543 282.312 0 273.357 0 262.312V132.838C0 124.781 4.83415 117.511 12.2636 114.395L281.264 1.55671C286.212 -0.519136 291.788 -0.519127 296.736 1.55672L565.736 114.395Z"/></svg>';
  // load-in logo: the mark masks a moving crop of the off season cover (bg/off.webp), built in so it paints with the first
  // frame. The brand color snaps over it at 1.4s and holds until the splash leaves at 1.8s (startSplash).
  const MPATH = LOGO.match(/ d="([^"]+)"/)[1];
  const MARK = `<svg viewBox="0 0 578 605" aria-hidden="true"><clipPath id="jmk"><path d="${MPATH}"/></clipPath><g clip-path="url(#jmk)"><image class="jgr" href="data:image/webp;base64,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" x="-361" y="-347.5" width="1300" height="1300"/></g><path class="jfl" d="${MPATH}"/></svg>`;
  // intro: centred logo loads in, then a full image screen with logo and text, then the sign-up form
  const intro = `<div class="jst jld" id="jsl"><div class="jlogo">${MARK}</div></div>
<div class="jst" id="jsh" hidden><picture><source media="(min-width:900px)" srcset="bg/off-w.webp"><img class="jbg" src="bg/off.webp" alt=""></picture><div class="jov"></div>
<div class="jtop">${LOGO}</div>
<div class="jhero"><h1>Get ready for season</h1><p>Log in to get a curated 6 week plan and track your progress.</p><button id="jgo" type="button">Get started</button><button id="jlog" class="jalt" type="button">Log back in</button></div></div>`;
  // one form for both paths: new players see every field; returning players start with email only
  const form = `<div class="jw" id="jsf" hidden>
<button class="jbk" id="jbk" type="button">‹ Back</button>
<h1 id="jT">Get started</h1>
<p id="jP">Enter your details and your team code to get started. No password needed.</p>
<label>Email<input id="jE" type="email" autocomplete="email"></label>
<div class="jgrow" id="jN"><label>First name<input id="jF" enterkeyhint="next" autocomplete="given-name"></label>
<label>Last name<input id="jL" enterkeyhint="next" autocomplete="family-name"></label>
<label>Team code<input id="jG" enterkeyhint="go" autocomplete="off" autocapitalize="characters" spellcheck="false"></label></div>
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

  // The signed-in account lives in tm-session ({id, token}); accounts and progress are stored in Neon via /api.
  let ses = ls0('tm-session'), loadedId = ses?.id || null, profile = ses ? ls0('tm-profile') : null, ready = false, lastSent = '';
  function ls0(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
  const ls = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const api = (path, body) => window.api(path, { method: 'POST', body, token: ses?.token });
  // keep a copy of the profile in this browser so settings and the avatar can show it
  const persist = () => ls('tm-profile', profile);

  // name and email edited in Settings
  document.addEventListener('change', async e => {
    const k = e.target.dataset?.pf;
    if (!k || !profile) return;
    const v = e.target.value.trim(), was = profile[k] || '';
    if (k === 'email' && !okEmail(v.toLowerCase())) { e.target.value = was; return; }
    if ((k === 'firstName' || k === 'lastName') && !v) { e.target.value = was; return; }
    const val = k === 'email' ? v.toLowerCase() : v;
    profile = { ...profile, [k]: val }; persist(); window.appRefresh?.();
    try { await api('profile', { [k]: val }); }
    catch (x) { if (x.status === 409) { profile = { ...profile, [k]: was }; persist(); e.target.value = was; alert(x.message); } }
  });

  // Reads this person's finished sessions from the app's local copy (stored under hcfc-<id>).
  function progress() {
    const mem = ls0('hcfc-' + ses?.id)?.mem || {};
    let done = 0, lastSession = '';
    for (const k in mem) {
      const d = mem[k];
      if (!k.startsWith('log_') || d.del || d.v?.st !== 'done') continue;
      done++;
      if (d.v.d && d.v.d > lastSession) lastSession = d.v.d;
    }
    return { done, lastSession };
  }
  async function syncProgress() {
    if (!ses || !profile) return;
    const p = progress(), key = p.done + '|' + p.lastSession;
    if (key === lastSent) return;
    try { await api('profile', p); lastSent = key; } catch { }
  }

  // The logo load-in plays on every open. Afterwards new visitors see the intro screen,
  // and returning players go straight to the app with their saved progress.
  let splashDone = false, outT = null;
  function startSplash() {
    const j = $('#jn');
    j.hidden = false;
    $('#jsl').hidden = false; $('#jsh').hidden = true; $('#jsf').hidden = true;
    $('#boot')?.remove(); // the splash now covers the app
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
    if (splashDone && ready) showJoin(!profile);
  }

  // ---- sign-up and log-in flow ----
  let pending = null, photo = '';
  const err = m => { $('#jX').textContent = m || ''; };
  const NEW_P = 'Enter your details and your team code to get started. No password needed.';
  function openForm(m) {
    err('');
    $('#jsh').hidden = true; $('#jsp').hidden = true; $('#jsf').hidden = false;
    $('#jT').textContent = m === 'new' ? 'Get started' : 'Welcome back';
    $('#jP').textContent = m === 'new' ? NEW_P : 'Enter the email you used when you signed up to resume your progress.';
    $('#jN').hidden = m !== 'new';
    $('#jE').enterKeyHint = m === 'new' ? 'next' : 'go';
    $('#jB').disabled = false;
    $('#jE').focus({ preventScroll: true });
  }
  function back() { $('#jsf').hidden = true; $('#jsp').hidden = true; $('#jsh').hidden = false; }

  // sign this device in; reload only when the app already has another account's progress loaded
  function signIn(r) {
    ses = { id: r.id, token: r.token }; ls('tm-session', ses);
    profile = r.profile; persist();
    if (loadedId && loadedId !== r.id) { location.reload(); return; }
    loadedId = r.id;
    window.appConnect?.(); window.appFace?.(); window.appRefresh?.();
    showJoin(false);
    syncProgress();
  }

  async function submit() {
    const btn = $('#jB');
    const email = $('#jE').value.trim().toLowerCase();
    if (!okEmail(email)) return err('Enter a valid email address.');
    err(''); btn.disabled = true;
    try {
      // an email that already signed up logs straight back in, from either path
      try { return signIn(await api('login', { email })); }
      catch (x) { if (x.status !== 404) throw x; }
      if ($('#jN').hidden) { // returning path, email not found: open the sign-up fields, keep the email
        $('#jT').textContent = 'Get started';
        $('#jP').textContent = 'We could not find an account with that email. Add your details and the team code from your coach to create one.';
        $('#jN').hidden = false;
        $('#jE').enterKeyHint = 'next';
        $('#jF').focus();
        return;
      }
      const first = $('#jF').value.trim(), last = $('#jL').value.trim(), code = $('#jG').value.trim();
      if (!first || !last) return err('Enter your first and last name.');
      if (!code) return err('Enter your team code.');
      if (!(await api('code', { code })).ok) return err('That team code is not right. Check with your coach.');
      pending = { email, firstName: first, lastName: last, code };
      showPhoto();
    } catch (x) {
      err(x.status === 500 ? 'Sign-up is not set up yet. Let your coach know.' : 'Could not reach the server. Check your connection and try again.');
    } finally { btn.disabled = false; }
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
    try {
      const r = await api('signup', pending);
      if (photo) ls('tm-face', photo);
      signIn(r);
    } catch (x) {
      $('#jY').textContent = x.status === 403 ? 'That team code is not right. Go back and check it.' : 'Could not save. Check your connection and try again.';
      btn.disabled = false;
    }
  }

  async function start() {
    if (!ses) { ready = true; return route(); }
    if (profile) { ready = true; route(); } // cached: open straight away, refresh below
    try {
      const r = await api('profile', {});
      profile = r.profile; persist(); window.appRefresh?.();
    } catch (x) {
      if (x.status === 401) { ses = null; profile = null; ls('tm-session', null); ls('tm-profile', null); }
    }
    ready = true; route();
    syncProgress();
    setInterval(syncProgress, 30000);
  }

  // Log out in Settings (also the last step of Clear app data): sign this device out so onboarding shows again.
  // The account and its progress stay saved in Neon, so Log back in with the same email restores them.
  window.tmLogout = () => {
    ['tm-session', 'tm-profile', 'tm-face', 'tm-out', 'tm-acct', 'tm-accts', 'tm-id'].forEach(k => ls(k, null));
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
    // return key: jump to the next visible field, or submit from the last one
    $('#jsf').addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return;
      e.preventDefault();
      const f = [...$('#jsf').querySelectorAll('input')].filter(i => !i.closest('[hidden]:not(#jsf)'));
      const next = f[f.indexOf(e.target) + 1];
      if (next) next.focus();
      else if (!$('#jB').disabled) { e.target.blur(); submit(); }
    });
    startSplash();
    start();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
