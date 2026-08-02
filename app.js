/* ------------------------------------------------------------------
   app.js — auth, sync and rendering.

   Runs in one of two modes:
     cloud  — firebase-config.js has real keys. Google sign-in, progress
              stored in Firestore under users/{your uid}.
     local  — config is still the placeholder, or Firebase can't be
              reached. Everything works, progress stays in this browser.
   ------------------------------------------------------------------ */

import { firebaseConfig } from './firebase-config.js';
import { SECTIONS, TOPIC, SEC, WEEKS, PHASES, MILESTONES, EXAM, W1, WEEK_MS, GO, GOBOOK } from './data.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2';
const CACHE_KEY = 'gate27cache';

/* ===================== STATE ===================== */
let fb = null;                 // { auth, db, mod } once Firebase is up
let user = null;               // Firebase user, or null in local mode
let checked = {};
let saveTimer = null;
let tab = 'week';
let selWeek = 0;
const openSubs = new Set();

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const initials = n => (n || '?').trim().split(/\s+/).slice(0,2).map(w => w[0]).join('').toUpperCase();
const setSave = m => { const el = $('save'); if (el) el.textContent = m; };

/* ===================== LOCAL CACHE ===================== */
const cache = {
  read(){ try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || null; } catch { return null; } },
  write(v){ try { localStorage.setItem(CACHE_KEY, JSON.stringify(v)); } catch {} }
};

/* ===================== FIREBASE ===================== */
async function initFirebase(){
  if (!firebaseConfig || !firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('PASTE')) return null;
  try {
    const [appMod, authMod, dbMod] = await Promise.all([
      import(`${SDK}/firebase-app.js`),
      import(`${SDK}/firebase-auth.js`),
      import(`${SDK}/firebase-firestore.js`)
    ]);
    const app = appMod.initializeApp(firebaseConfig);
    return {
      auth: authMod.getAuth(app),
      db: dbMod.getFirestore(app),
      a: authMod,
      d: dbMod
    };
  } catch (e) {
    console.warn('Firebase unavailable, running locally:', e);
    return null;
  }
}

const AUTH_ERRORS = {
  'auth/unauthorized-domain': 'This domain is not on your Firebase allow-list. Open Firebase console \u2192 Authentication \u2192 Settings \u2192 Authorized domains and add it.',
  'auth/operation-not-allowed': 'Google sign-in is not switched on yet. Firebase console \u2192 Authentication \u2192 Sign-in method \u2192 enable Google.',
  'auth/popup-blocked': 'Your browser blocked the sign-in popup. Allow popups for this site and try again.',
  'auth/popup-closed-by-user': 'The sign-in window closed before finishing. Try once more.',
  'auth/configuration-not-found': 'Authentication is not set up in this Firebase project yet. Enable it in the console under Authentication \u2192 Get started.'
};

async function signIn(){
  if (!fb) return;
  const provider = new fb.a.GoogleAuthProvider();
  $('gate-err').innerHTML = '';
  try {
    await fb.a.signInWithPopup(fb.auth, provider);
  } catch (e) {
    if (e.code === 'auth/popup-blocked') {
      try { await fb.a.signInWithRedirect(fb.auth, provider); return; } catch {}
    }
    $('gate-err').innerHTML = `<div class="err">${esc(AUTH_ERRORS[e.code] || 'Sign-in failed.')}
      <br><code>${esc(e.code || 'unknown')}</code></div>`;
  }
}

async function loadFromCloud(){
  const ref = fb.d.doc(fb.db, 'users', user.uid);
  const snap = await fb.d.getDoc(ref);
  const cloud = snap.exists() ? (snap.data().checked || {}) : null;
  const local = cache.read();

  if (cloud === null && local && local.uid === user.uid && Object.keys(local.checked || {}).length) {
    // first sync on a new device that already had offline progress: push it up
    checked = local.checked;
    await pushNow();
    return 'Restored this device\u2019s progress to your account.';
  }
  checked = cloud || {};
  cache.write({ uid: user.uid, checked });
  const n = Object.keys(checked).length;
  return n ? `Loaded ${n} completed items.` : 'Fresh start. Tick your first topic.';
}

async function pushNow(){
  const ref = fb.d.doc(fb.db, 'users', user.uid);
  await fb.d.setDoc(ref, {
    checked,
    name: user.displayName || '',
    email: user.email || '',
    updatedAt: Date.now()
  });
}

function persist(){
  clearTimeout(saveTimer);
  if (user) cache.write({ uid: user.uid, checked });
  else cache.write({ uid: 'local', checked });

  if (!fb || !user) { setSave('Saved on this device.'); return; }

  setSave('Saving\u2026');
  saveTimer = setTimeout(async () => {
    try {
      await pushNow();
      setSave('Synced at ' + new Date().toTimeString().slice(0,5) + '.');
    } catch (e) {
      setSave('Offline \u2014 kept on this device, will sync when you reconnect.');
      console.warn(e);
    }
  }, 700);
}

/* ===================== DERIVED ===================== */
const nowIdx = Math.max(0, Math.min(WEEKS.length - 1, Math.floor((Date.now() - W1.getTime()) / WEEK_MS)));
selWeek = nowIdx;

const weekLoad = w => w.load != null ? w.load : w.topics.reduce((a,id) => a + (TOPIC[id] ? TOPIC[id].h : 0), 0);
const weekItems = w => [...w.topics, ...w.tasks.map((_, i) => 'w' + w.n + 't' + i)];
const weekDone = w => { const it = weekItems(w); return it.length ? it.filter(id => checked[id]).length / it.length : 0; };
function weekSections(w){ const out = []; w.topics.forEach(id => { const s = TOPIC[id].sid; if (!out.includes(s)) out.push(s); }); return out; }

const ALL_TOPICS = Object.keys(TOPIC);
const TOTAL_H = ALL_TOPICS.reduce((a,id) => a + TOPIC[id].h, 0);
const doneHours = () => ALL_TOPICS.filter(id => checked[id]).reduce((a,id) => a + TOPIC[id].h, 0);

/* ===================== RENDER PIECES ===================== */
function topicRow(id){
  const t = TOPIC[id], open = openSubs.has(id);
  return `<div class="row">
      <label class="item">
        <input type="checkbox" data-id="${id}" ${checked[id] ? 'checked' : ''}>
        <span class="box"></span>
        <span class="txt">${esc(t.name)}<small>${esc(t.section)}</small></span>
      </label>
      <button class="exp" data-exp="${id}">${open ? 'hide' : t.sub.length + ' parts'}</button>
      <span class="hrs">${t.h}h</span>
    </div>
    <div class="subs" data-subs="${id}" ${open ? '' : 'hidden'}><ul>${t.sub.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`;
}

const taskRow = (id, text) => `<div class="row"><label class="item">
    <input type="checkbox" data-id="${id}" ${checked[id] ? 'checked' : ''}>
    <span class="box"></span><span class="txt">${esc(text)}</span></label></div>`;

function resList(s){
  const rows = s.res.map(r => {
    const cls = r.k === 'TUF+' ? 'rk tuf' : (r.k === 'PYQ' ? 'rk pyq' : 'rk');
    const inner = `<span class="${cls}">${esc(r.k)}</span><span>${esc(r.t)}</span>`;
    return r.u ? `<a href="${r.u}" target="_blank" rel="noopener">${inner}</a>` : `<span class="noline">${inner}</span>`;
  }).join('');
  return `<div class="res">${rows}</div>` + (s.tuf ? `<div class="tufnote"><b>Where TUF+ fits</b>${esc(s.tuf)}</div>` : '');
}

function weekCard(w, open){
  const i = WEEKS.indexOf(w), pct = Math.round(weekDone(w) * 100);
  const secs = weekSections(w), primary = secs.length ? SEC[secs[0]] : null;
  return `<div class="card ${open ? 'open' : ''}" data-card="${i}">
    <button class="card-hd">
      <span class="wk-no">W${String(w.n).padStart(2,'0')}</span>
      <span class="card-t">${esc(w.focus)} ${i === nowIdx ? '<span class="now-badge">NOW</span>' : ''}<em>${esc(w.label)} · ${weekLoad(w)} hrs of new material</em></span>
      <span class="meter"><i style="width:${pct}%"></i></span><span class="pct">${pct}%</span>
    </button>
    <div class="card-bd">
      ${w.topics.length ? `<div class="grp-lbl">Learn — open a topic to see exactly what it contains</div>${w.topics.map(topicRow).join('')}` : ''}
      <div class="grp-lbl">Practise</div>${w.tasks.map((t, j) => taskRow('w' + w.n + 't' + j, t)).join('')}
      ${primary ? `<div class="grp-lbl">Where to learn ${esc(primary.name)}</div>${resList(primary)}` : ''}
    </div></div>`;
}

function sectionCard(s){
  const done = s.topics.filter(t => checked[t.id]).length;
  const pct = Math.round(done / s.topics.length * 100);
  return `<div class="card" data-sec="${s.id}">
    <button class="card-hd">
      <span class="wk-no">${s.marks}m</span>
      <span class="card-t">${esc(s.name)}<em>${done} of ${s.topics.length} topics${s.note ? ' · ' + esc(s.note) : ''}</em></span>
      <span class="meter"><i style="width:${pct}%"></i></span><span class="pct">${pct}%</span>
    </button>
    <div class="card-bd">
      <div class="grp-lbl">Resources</div>${resList(s)}
      <div class="grp-lbl">Topics</div>${s.topics.map(t => topicRow(t.id)).join('')}
    </div></div>`;
}

const RHYTHM = `
<div class="prose">
  <p>You have <strong>27 weeks</strong> and a full-time job. That works out to roughly <strong>22 hours a week</strong>, which is enough — but only if the hours are fixed in advance rather than found when you feel like it.</p>
  <h3>Weekdays — 3 hours</h3>
  <div class="slot"><div class="slot-t">05:30 – 07:00</div><div class="slot-d"><strong>New theory</strong><span>The only slot where you learn something for the first time. Phone in another room.</span></div></div>
  <div class="slot"><div class="slot-t">Commute / lunch</div><div class="slot-d"><strong>20 min aptitude</strong><span>Ten quantitative or verbal questions a day. The cheapest 15 marks in the paper.</span></div></div>
  <div class="slot"><div class="slot-t">21:30 – 22:30</div><div class="slot-d"><strong>Problems only</strong><span>Previous-year questions on whatever you did that morning. No reading, no videos.</span></div></div>
  <h3>Saturday — 5 hours</h3>
  <div class="slot"><div class="slot-t">10:00 – 13:00</div><div class="slot-d"><strong>The week's heavy topic</strong><span>Whatever needs an uninterrupted stretch: DP, pipelining, LR parsing, normalization.</span></div></div>
  <div class="slot"><div class="slot-t">16:00 – 18:00</div><div class="slot-d"><strong>PYQ sweep</strong><span>Every GATE question ever asked on this week's topics.</span></div></div>
  <h3>Sunday — 4 hours</h3>
  <div class="slot"><div class="slot-t">10:00 – 11:00</div><div class="slot-d"><strong>Timed test</strong><span>25 questions on the week's topics. Timed, no notes.</span></div></div>
  <div class="slot"><div class="slot-t">11:00 – 12:00</div><div class="slot-d"><strong>Analysis</strong><span>Every wrong answer into the error ledger with the reason: didn't know it, misread it, or ran out of time.</span></div></div>
  <div class="slot"><div class="slot-t">15:00 – 17:00</div><div class="slot-d"><strong>Summary sheet + backlog</strong><span>One page for the week, handwritten. In January you revise from these and nothing else.</span></div></div>

  <div class="note"><strong>The three rules that decide this.</strong>
    <ul class="tight" style="margin-top:8px">
      <li><strong>Never skip the morning slot.</strong> Evening study gets eaten by work; mornings don't. If a day collapses, drop the night hour.</li>
      <li><strong>A topic is not done until its previous-year questions are done.</strong> GATE repeats its own question patterns more than any other exam.</li>
      <li><strong>The error ledger runs everything after December.</strong> Your second pass is driven by what you got wrong, not by the table of contents.</li>
    </ul>
  </div>

  <h3>How to use TUF+ here</h3>
  <p>Your subscription is built for interviews, which overlaps with GATE on maybe a third of the paper. It is genuinely strong for Programming, Data Structures and Algorithms — use the A2Z path for those and you can move faster than this plan assumes. Its core-subject material on OS, DBMS and Networks is a decent first exposure but stops well short of GATE's numericals. It has nothing on Theory of Computation, Compiler Design, Digital Logic, Computer Organization or Engineering Mathematics — together about 40 marks. Each subject card in the Syllabus tab spells out where the line falls.</p>

  <h3>The one resource you cannot skip</h3>
  <p>GATE Overflow. Every previous-year question since 1987, with worked solutions and discussion, free.</p>
  <div class="res">
    <a href="${GOBOOK}" target="_blank" rel="noopener"><span class="rk pyq">PYQ</span><span>GATE Overflow — previous year PDFs, read online</span></a>
    <a href="${GO}" target="_blank" rel="noopener"><span class="rk pyq">PYQ</span><span>GATE Overflow — browse questions by subject</span></a>
  </div>

  <h3>Dates to watch</h3>
  <p>Applications open <strong>14 August 2026</strong> and close <strong>30 September 2026</strong> on GOAPS. GATE 2027 runs across <strong>6, 7, 13, 14, 20 and 21 February 2027</strong>. The day for the CS paper isn't published yet, so this plan targets the earliest. If CS lands later you gain up to two weeks — check gate2027.iitm.ac.in once the schedule appears.</p>
</div>`;

/* ===================== RENDER ===================== */
function renderAccount(){
  const av = $('av');
  if (user) {
    av.innerHTML = user.photoURL
      ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`
      : esc(initials(user.displayName || user.email));
    $('pname').firstChild.textContent = user.displayName || 'Signed in';
    $('pmeta').textContent = user.email || '';
  } else {
    av.textContent = '–';
    $('pname').firstChild.textContent = 'Local mode';
    $('pmeta').textContent = 'this browser only';
  }
}

function renderHero(){
  $('days').textContent = Math.max(0, Math.ceil((EXAM - Date.now()) / 86400000));
  const dh = doneHours();
  $('pct-all').textContent = Math.round(dh / TOTAL_H * 100) + '%';
  $('hrs-all').textContent = dh + ' of ' + TOTAL_H + ' hrs';
  $('wk-now').textContent = WEEKS[nowIdx].n;
  const ph = PHASES.find(p => p.n === WEEKS[nowIdx].phase);
  $('phase-now').textContent = 'Phase ' + ph.n + ' — ' + ph.name.split(' — ')[0];
  const next = MILESTONES.find(m => new Date(m.d + 'T00:00:00') > new Date());
  $('deadline').textContent = next
    ? next.t + ' · ' + new Date(next.d + 'T00:00:00').toLocaleDateString('en-GB', { day:'numeric', month:'short' })
    : 'Paper day';
}

function renderRail(){
  const max = Math.max(...WEEKS.map(weekLoad));
  $('rail').innerHTML = WEEKS.map((w, i) => {
    const h = Math.round(22 + (weekLoad(w) / max) * 78), f = Math.round(weekDone(w) * 100);
    return `<button class="tick ${i === nowIdx ? 'now' : ''} ${i === selWeek ? 'sel' : ''}" data-week="${i}"
      title="Week ${w.n} · ${w.label} · ${w.focus} · ${f}% done" aria-label="Week ${w.n}, ${w.label}, ${f} percent done">
      <span class="tick-bar" style="height:${h}%"><span class="tick-fill" style="height:${f}%"></span></span></button>`;
  }).join('');
  $('axis').innerHTML = PHASES.map((p, i) =>
    `<div class="band ${i === 0 ? 'b1' : ''}" style="flex:${p.weeks}">${esc(p.name)}</div>`).join('');
}

function render(){
  renderAccount(); renderHero(); renderRail();
  const p = $('panel');
  if (tab === 'week') {
    const w = WEEKS[selWeek];
    const prev = selWeek > 0 ? WEEKS[selWeek - 1] : null;
    const nxt = selWeek < WEEKS.length - 1 ? WEEKS[selWeek + 1] : null;
    p.innerHTML = weekCard(w, true)
      + (prev ? `<div class="eyebrow" style="margin:22px 0 8px">Behind you</div>` + weekCard(prev, false) : '')
      + (nxt ? `<div class="eyebrow" style="margin:22px 0 8px">Coming up</div>` + weekCard(nxt, false) : '');
  } else if (tab === 'plan') {
    p.innerHTML = WEEKS.map(w => weekCard(w, WEEKS.indexOf(w) === selWeek)).join('');
  } else if (tab === 'syl') {
    p.innerHTML = `<div class="eyebrow" style="margin-bottom:12px">Marks are the typical weight of each section &middot; open a topic to see its parts</div>`
      + SECTIONS.map(sectionCard).join('');
  } else {
    p.innerHTML = RHYTHM;
  }
}

/* ===================== MODALS ===================== */
const mount = $('mount');
const closeModal = () => { mount.innerHTML = ''; };
const modal = html => { mount.innerHTML = `<div class="scrim" data-scrim="1"><div class="modal">${html}</div></div>`; };

function exportModal(){
  const payload = JSON.stringify({ v:3, who:user ? user.email : 'local', exported:new Date().toISOString(), checked }, null, 1);
  modal(`<h2>Export</h2>
    <p>Everything you have ticked, as a file. Useful as a backup or to move progress to another account.</p>
    <textarea id="bk" readonly>${esc(payload)}</textarea>
    <div class="mrow"><button class="solid" id="dl">Download file</button>
      <button class="ghost" id="cp">Copy text</button>
      <button class="ghost" data-close="1">Close</button></div>`);
  $('dl').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([payload], { type:'application/json' }));
    a.download = 'gate2027-progress.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $('cp').onclick = () => {
    const t = $('bk'); t.select();
    try { document.execCommand('copy'); $('cp').textContent = 'Copied'; } catch {}
  };
}

function importModal(){
  modal(`<h2>Import</h2>
    <p>Paste an exported file below. This replaces whatever is ticked right now.</p>
    <textarea id="rs" placeholder="Paste the exported JSON here"></textarea>
    <div class="mrow"><button class="solid" id="ld">Load it</button>
      <button class="ghost" data-close="1">Cancel</button></div>
    <p id="rerr" style="color:var(--brick);margin-top:10px"></p>`);
  $('ld').onclick = () => {
    try {
      const d = JSON.parse($('rs').value);
      if (!d || typeof d.checked !== 'object') throw 0;
      checked = d.checked; closeModal(); render(); persist();
    } catch {
      $('rerr').textContent = "That doesn't look like an export file. Paste the whole text, braces included.";
    }
  };
}

/* ===================== EVENTS ===================== */
document.addEventListener('change', e => {
  const cb = e.target.closest('input[type=checkbox][data-id]');
  if (!cb) return;
  if (cb.checked) checked[cb.dataset.id] = true; else delete checked[cb.dataset.id];
  persist();
  renderHero(); renderRail();
  document.querySelectorAll(`input[data-id="${cb.dataset.id}"]`).forEach(o => { o.checked = cb.checked; });
  document.querySelectorAll('.card').forEach(card => {
    let pct;
    if (card.dataset.card != null) pct = Math.round(weekDone(WEEKS[+card.dataset.card]) * 100);
    else if (card.dataset.sec) {
      const s = SEC[card.dataset.sec];
      const done = s.topics.filter(t => checked[t.id]).length;
      pct = Math.round(done / s.topics.length * 100);
      card.querySelector('.card-t em').textContent = done + ' of ' + s.topics.length + ' topics' + (s.note ? ' · ' + s.note : '');
    } else return;
    card.querySelector('.meter i').style.width = pct + '%';
    card.querySelector('.pct').textContent = pct + '%';
  });
});

document.addEventListener('click', e => {
  if (e.target.closest('[data-close]') || e.target.dataset.scrim) { closeModal(); return; }

  const exp = e.target.closest('[data-exp]');
  if (exp) {
    const id = exp.dataset.exp;
    const box = document.querySelector(`[data-subs="${id}"]`);
    if (box.hasAttribute('hidden')) { box.removeAttribute('hidden'); openSubs.add(id); exp.textContent = 'hide'; }
    else { box.setAttribute('hidden',''); openSubs.delete(id); exp.textContent = TOPIC[id].sub.length + ' parts'; }
    return;
  }

  const tick = e.target.closest('.tick');
  if (tick) {
    selWeek = +tick.dataset.week; tab = 'week';
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.tab === 'week'));
    render(); return;
  }

  const tb = e.target.closest('.tab');
  if (tb) {
    tab = tb.dataset.tab;
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t === tb));
    render(); return;
  }

  const hd = e.target.closest('.card-hd');
  if (hd) { hd.closest('.card').classList.toggle('open'); return; }

  switch (e.target.id) {
    case 'signin':  signIn(); break;
    case 'signout': if (fb) fb.a.signOut(fb.auth); break;
    case 'backup':  exportModal(); break;
    case 'restore': importModal(); break;
    case 'reset':
      if (confirm('Clear every tick? Export first if you are not sure.')) { checked = {}; persist(); render(); }
      break;
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ===================== BOOT ===================== */
function localMode(reason){
  const local = cache.read();
  checked = (local && local.checked) ? local.checked : {};
  $('gate').hidden = true;
  $('app').hidden = false;
  $('warn').innerHTML = `<div class="banner">${reason}</div>`;
  render();
  setSave('Saved on this device.');
}

(async function boot(){
  fb = await initFirebase();

  if (!fb) {
    localMode(`<b>Running without sign-in.</b> Fill in <code>firebase-config.js</code> with your own Firebase
      project keys to turn on Google sign-in and sync across devices. Everything else works now —
      progress is stored in this browser.`);
    setInterval(renderHero, 60000);
    return;
  }

  fb.a.onAuthStateChanged(fb.auth, async u => {
    user = u;
    if (!u) {
      $('app').hidden = true;
      $('gate').hidden = false;
      return;
    }
    $('gate').hidden = true;
    $('app').hidden = false;
    setSave('Loading your progress\u2026');
    render();
    try {
      const msg = await loadFromCloud();
      render();
      setSave(msg);
    } catch (e) {
      const local = cache.read();
      checked = (local && local.uid === u.uid && local.checked) ? local.checked : {};
      render();
      setSave('Could not reach the database \u2014 showing this device\u2019s copy.');
      $('warn').innerHTML = `<div class="banner"><b>Firestore did not respond.</b> Check that you created a
        Firestore database in the Firebase console and published the rules from <code>firestore.rules</code>.</div>`;
      console.warn(e);
    }
  });

  setInterval(renderHero, 60000);
})();
