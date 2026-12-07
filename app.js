/* واجهة التطبيق والتنقّل */
(function () {
  'use strict';
  const { Engine, Sound, LS, safeColor, safeGrad } = window.IMA;
  const $ = id => document.getElementById(id);

  /* R82: مصدر واحد لرقم النسخة. الهارنس (harness/checkrelease.sh) بيقارنه بـCACHE جوه sw.js
     وبيطلع ERROR لو اختلفوا — عشان ما ننشرش نسخة واللاعب الراجع يفضل على القديمة من الكاش. */
  const APP_VER = 'v135';
  window.APP_VER = APP_VER;
  /* R124: لو الصفحة اتحمّلت بنسختين مختلفتين (HTML جديد + app.js قديم من كاش المتصفح)
     نعمل reload مرة واحدة بس — بعدها بنستسلم عشان ما يبقاش فيه لوب. */
  (function guardMix() {
    const htmlV = document.body && document.body.getAttribute('data-v');
    if (!htmlV || htmlV === APP_VER) return;
    try {
      const key = htmlV + '|' + APP_VER;
      if (sessionStorage.getItem('ima-mix-reload') === key) return;
      sessionStorage.setItem('ima-mix-reload', key);
    } catch (e) { return; }
    location.reload();
  })();

  /* R58: أيقونة شارة «ابدأ» جوه الغلاف كانت بتاخد مقاس الغلاف كله (قاعدة .story-cover svg)
     فطلعت مثلث دهبي كبير بيتقصّ من فوق. هنا بنحجمها 1em، والغلاف بيتقص على حدود الكارت. */
  (function coverBadgeFix() {
    var css =
      '.story-cover .play-badge svg,.archive-cover .ac-badge svg{width:1em;height:1em;display:inline-block;vertical-align:-.14em}' +
      '.play-badge,.ac-badge{max-width:calc(100% - 16px);overflow:hidden}' +
      '.story-cover,.archive-cover{border-radius:inherit}' +
      '.story-cover{overflow:hidden}' +
      '.path-list{list-style:none;padding-inline-start:0}' +
      '.path-row{display:flex;gap:8px;align-items:flex-start;width:100%;min-height:44px;text-align:start;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:9px 11px;color:inherit;font:inherit;cursor:pointer;margin-bottom:6px}' +
      '.path-row.flat{cursor:default;background:transparent;border-color:transparent;padding-inline-start:2px}' +
      '.path-row .path-back{flex:none;color:var(--gold);line-height:1.5}' +
      '.path-row .path-txt{flex:1 1 auto}' +
      '.path-tip{display:block;font-weight:400;color:var(--ink-dim);font-size:.78rem;margin-top:3px}' +
      '.route-head{font-size:.82rem;color:var(--gold);font-weight:700;margin:2px 0 8px}' +
      '.route-item{margin-bottom:8px}' +
      '.route-row{display:flex;gap:10px;align-items:center;width:100%;min-height:44px;text-align:start;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:9px 12px;color:inherit;font:inherit;cursor:pointer}' +
      '.route-item.open .route-row{border-color:rgba(232,179,75,.5)}' +
      '.route-ico{flex:none}' +
      '.route-main{flex:1 1 auto;display:flex;flex-direction:column;gap:2px;min-width:0}' +
      '.route-main b{font-weight:700}' +
      '.route-sub{font-size:.74rem;color:var(--ink-dim)}' +
      '.route-caret{flex:none;color:var(--gold);transition:transform .15s}' +
      '.route-item.open .route-caret{transform:rotate(180deg)}' +
      '.route-path{margin:6px 0 0;padding-inline-start:22px;color:var(--ink-dim);font-size:.8rem;line-height:1.85}' +
      '.route-empty{font-size:.82rem;margin:2px 0 14px}' +
      '.route-new{display:inline-block;margin-inline-start:6px;padding:1px 8px;border-radius:999px;border:1px solid rgba(89,201,138,.6);color:#59c98a;font-size:.7rem}' +
      '.ending-discovery{display:flex;gap:8px;align-items:center;justify-content:flex-start;flex-wrap:nowrap;text-align:start;margin:10px auto 2px;padding:9px 12px;border-radius:14px;font-size:.86rem;font-weight:700;line-height:1.5;color:var(--gold);background:linear-gradient(180deg,rgba(232,179,75,.16),rgba(232,179,75,.05));border:1px solid rgba(232,179,75,.5);max-width:100%}' +
      '.ending-discovery .d-txt{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}' +
      '.ending-discovery .d-txt b{font-weight:700}' +
      '.ending-discovery .d-sub{font-weight:400;font-size:.76rem;color:var(--ink-dim);line-height:1.4}' +
      '.ending-discovery.repeat{color:var(--ink-dim);background:rgba(255,255,255,.03);border-color:rgba(255,255,255,.12)}' +
      '.ending-discovery .d-ico{flex:none;display:inline-flex}' +
      '.ending-discovery .d-ico svg{width:1.05em;height:1.05em}' +
      '.alt-route{margin:10px 0 6px;padding:12px 14px;border:1px solid rgba(232,179,75,.35);border-radius:14px;background:rgba(232,179,75,.06)}' +
      '.alt-head{display:flex;align-items:center;gap:8px;font-size:.8rem;color:var(--gold);font-weight:700;margin-bottom:6px}' +
      '.alt-ico{flex:none;display:inline-flex}' +
      '.alt-txt{font-size:.92rem;line-height:1.7;margin-bottom:10px}' +
      '.alt-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:44px;font:inherit;font-size:.86rem;font-weight:700;color:var(--ink);background:rgba(255,255,255,.04);border:1px solid rgba(232,179,75,.45);border-radius:12px;padding:8px 12px;cursor:pointer}' +
      '.alt-btn:active{background:rgba(232,179,75,.16)}' +
      '.challenge-flag{display:inline-flex;align-items:center;gap:5px;margin-top:4px;padding:2px 9px;border-radius:999px;font-size:.7rem;font-weight:700;color:#ff9d5c;border:1px solid rgba(255,157,92,.55);background:rgba(255,157,92,.1);white-space:nowrap;max-width:100%}' +
      '.challenge-flag svg{width:1em;height:1em}' +
      '.hard-note{font-size:.78rem;color:var(--ink-dim);margin:-2px 0 10px;text-align:center;line-height:1.6}' +
      '.hard-btn{color:#ff9d5c;border-color:rgba(255,157,92,.5)}' +
      '.detail-hard-wrap{display:flex;flex-direction:column;gap:6px;margin:0 0 10px}' +
      '.detail-hard-wrap .hard-btn{width:100%;min-height:44px}' +
      '.detail-hard-wrap .hard-note{margin:0}' +
      '.ending-compare{margin-top:6px;font-size:.82rem;color:var(--ink-dim);line-height:1.75}' +
      '.ending-compare b{color:var(--gold);font-weight:700}' +
      '.ending-compare .cmp-up{color:#59c98a;font-weight:700}';
    var st = document.createElement('style');
    st.id = 'ima-cover-fix';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  })();

  /* فهرس القصص خفيف: بييجي مع أول تحميل، ونص القصة نفسه بيتحمّل عند الطلب */
  window.BUILTIN_STORIES = (window.STORY_META || []).slice();

  /* وصف الصفحة (og:description) بيتحسب من البيانات نفسها — مفيش أرقام مكتوبة بالإيد */
  function syncOgDesc() {
    const el = document.getElementById('og-desc');
    const st = window.BUILTIN_STORIES || [];
    if (!el || !st.length) return;
    const ends = st.reduce((a, s) => a + ((s.endings && s.endings.length) || 0), 0);
    if (!ends) return;
    el.setAttribute('content', st.length + ' قصة عربية تفاعلية كاملة، ' + ends + ' نهاية مختلفة، تحدي يومي وأسبوعي، ومحرر لتكتب قصتك وتشاركها برابط.');
  }

  function storyLoaded(st) { return !!(st && st.nodes); }

  function loadStory(st) {
    if (!st) return Promise.reject(new Error('no-story'));
    if (storyLoaded(st)) return Promise.resolve(st);
    if (st._loading) return st._loading;
    st._loading = new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = st.file;
      tag.async = true;
      tag.onload = () => {
        const full = window[st.global];
        if (!full || !full.nodes) { st._loading = null; reject(new Error('bad-story')); return; }
        // ننسخ كل بيانات القصة (المشاهد، البداية، المؤشرات، الأدلة، وأي حقل إضافي)
        Object.assign(st, full);
        resolve(st);
      };
      tag.onerror = () => { st._loading = null; reject(new Error('load-failed')); };
      document.head.appendChild(tag);
    });
    return st._loading;
  }

  function endingsOf(story) {
    if (story && story.endings) return story.endings;
    if (!story || !story.nodes) return [];
    return Object.keys(story.nodes).filter(k => story.nodes[k].ending).map(k => {
      const n = story.nodes[k];
      return { id: k, type: n.type || 'open', title: n.title, icon: n.icon || '🏁', score: n.score || 0, secret: !!n.secret };
    });
  }

  /* تحميل محرر القصص عند الحاجة فقط (بيوفّر ~21KB من أول تحميل).
     لو التحميل فشل (شبكة قطعت أو الكاش لسه ما نزلش) بنجرّب مرة تانية بعد لحظة،
     وبنحمّله في الخلفية بعد أول زيارة عشان يفتح حتى بدون إنترنت. */
  let editorPromise = null;
  function loadEditorScript(attempt) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = attempt ? 'editor.js?retry=' + attempt : 'editor.js';
      s.async = true;
      s.onload = () => (window.IMAEditor ? resolve(window.IMAEditor) : reject(new Error('editor-empty')));
      s.onerror = () => { if (s.parentNode) s.parentNode.removeChild(s); reject(new Error('editor-load-failed')); };
      document.body.appendChild(s);
    });
  }
  function ensureEditor() {
    if (window.IMAEditor) return Promise.resolve(window.IMAEditor);
    if (editorPromise) return editorPromise;
    editorPromise = loadEditorScript(0)
      .catch(() => new Promise(r => setTimeout(r, 900)).then(() => loadEditorScript(1)))
      .catch(err => { editorPromise = null; throw err; });
    return editorPromise;
  }
  /* تحميل المحرر في الخلفية بعد ما الصفحة تهدى — الكاش بيبقى فيه، فالتكلفة شبه صفر */
  function warmEditor() {
    if (!('serviceWorker' in navigator)) return;
    const run = () => {
      if (!navigator.serviceWorker.controller) return;
      ensureEditor().catch(() => {});
    };
    if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 6000 });
    else setTimeout(run, 3000);
  }

  function openStory(story, customId, cardEl, hard) {
    if (customId || storyLoaded(story)) { startStory(story, customId, hard); return; }
    if (cardEl) cardEl.classList.add('loading');
    loadStory(story).then(() => {
      if (cardEl) cardEl.classList.remove('loading');
      startStory(story, null, hard);
    }).catch(() => {
      if (cardEl) cardEl.classList.remove('loading');
      toast('⚠ مش قادر أحمّل القصة — اتأكد من الإنترنت وجرّب تاني', 4000);
    });
  }

  /* تحميل باقي القصص في الخلفية بعد ما الصفحة تخلص، عشان اللعب بعدها يبقى فوري */
  function prefetchStories() {
    const conn = navigator.connection || {};
    if (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')) return;
    // الـservice worker بيحفظ ملفات القصص كلها أول زيارة، فالتحميل المسبق هنا بيبقى تحميل مزدوج على الموبايل
    if ('serviceWorker' in navigator) return;
    const queue = window.BUILTIN_STORIES.filter(s => !storyLoaded(s));
    let i = 0;
    const step = () => {
      if (i >= queue.length) return;
      loadStory(queue[i++]).then(() => setTimeout(step, 250)).catch(() => {});
    };
    const start = () => setTimeout(step, 600);
    if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 4000 });
    else start();
  }

  /* إحصاءات اللاعب */
  let trophyExpanded = false;
  function getStats() { return LS.get('stats', { runs: 0, endings: 0, best: 0 }); }

  /* سلسلة الأيام: كم يوم ورا بعض اللاعب فتح قصة */
  function haptic(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {}
  }
  function todayKey(d) {
    const x = d || new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  function playStreak() {
    const days = LS.get('play_days', []) || [];
    const set = {};
    days.forEach(d => { set[d] = 1; });
    let n = 0;
    const d = new Date();
    for (let i = 0; i < 400; i++) {
      if (!set[todayKey(d)]) break;
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  function bumpRun(storyId) {
    const s = getStats();
    s.runs = (s.runs || 0) + 1;
    const days = LS.get('play_days', []) || [];
    const tk = todayKey();
    if (days.indexOf(tk) === -1) { days.push(tk); LS.set('play_days', days.slice(-120)); }
    if (storyId) { s.played = s.played || {}; s.played[storyId] = (s.played[storyId] || 0) + 1; }
    LS.set('stats', s);
  }
  function refreshStats(sc) {
    const s = getStats();
    let found = 0;
    window.BUILTIN_STORIES.forEach(st => {
      const got = getTrophies()[st.id] || {};
      endingsOf(st).forEach(e => { if (got[e.id]) found++; });
    });
    s.endings = found;
    s.best = Math.max(s.best || 0, sc || 0);
    LS.set('stats', s);
  }

  /* أسماء النهايات المكتشفة: {storyId: {nodeId: title}} */
  function getTrophies() { return LS.get('trophies', {}); }
  function unlockEnding(storyId, nodeId, title) {
    const t = getTrophies();
    if (!t[storyId]) t[storyId] = {};
    t[storyId][nodeId] = title;
    LS.set('trophies', t);
  }

  /* سجل الطرق: كل مرة توصل لنهاية، بنحفظ الطريق اللي مشيت فيه (قرارات + نهاية + نتيجة) */
  const ROUTES_MAX = 20;
  function getRoutes() { return LS.get('routes', {}); }
  function recordRoute(story, endingId, endingTitle, score) {
    const all = getRoutes();
    const list = all[story.id] || [];
    const path = (Engine.history || []).map(h => String(h.text || '').slice(0, 90));
    list.push({
      e: endingId,
      t: String(endingTitle || '').replace(/^(النهاية الحقيقية: ?|نهاية: ?)/, ''),
      s: score || 0,
      d: Date.now(),
      p: path
    });
    all[story.id] = list.slice(-ROUTES_MAX);
    LS.set('routes', all);
    return all[story.id].length;
  }
  function routeDate(ts) {
    try {
      return new Date(ts).toLocaleDateString('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });
    } catch (e) {
      const d = new Date(ts);
      return d.getDate() + '/' + (d.getMonth() + 1);
    }
  }

  /* ====== حفظ التقدّم ونقله بين الأجهزة (كود واحد بدون حساب) ====== */
  const BACKUP_PREFIX = 'IMA1-';
  const BACKUP_KEYS = ['trophies', 'best_scores', 'stats', 'play_days', 'weekly_medals', 'challenge_best', 'weekly_best', 'case_best', 'badges_seen', 'perfect_paths'];

  function b64encode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64decode(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function backupCode() {
    const d = {};
    BACKUP_KEYS.forEach(k => { const v = LS.get(k, null); if (v !== null) d[k] = v; });
    const payload = { v: 1, at: Date.now(), d };
    const raw = b64encode(JSON.stringify(payload)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return BACKUP_PREFIX + raw;
  }

  function backupSummary() {
    const t = getTrophies();
    let endings = 0, stories = 0;
    Object.keys(t).forEach(k => { const n = Object.keys(t[k] || {}).length; endings += n; if (n) stories++; });
    const s = getStats();
    if (!endings && !(s.runs || 0)) {
      return 'لسه مفيش تقدّم على الجهاز ده. العب أول مغامرة، وبعدها الكود ده هيبقى فيه نهاياتك ونقاطك وشاراتك.';
    }
    const parts = [];
    if (endings) parts.push(endings + ' نهاية في ' + stories + ' قصة');
    if (s.runs) parts.push(s.runs + ' جولة');
    if (s.best) parts.push('أعلى نتيجة ' + s.best + ' نقطة');
    return 'الكود فيه: ' + parts.join('، و') + '.';
  }

  function mergeProgress(d) {
    let added = 0;
    // النهايات المكتشفة
    if (d.trophies && typeof d.trophies === 'object') {
      const t = getTrophies();
      Object.keys(d.trophies).forEach(sid => {
        const src = d.trophies[sid];
        if (!src || typeof src !== 'object') return;
        t[sid] = t[sid] || {};
        Object.keys(src).forEach(nid => {
          if (!t[sid][nid]) { t[sid][nid] = String(src[nid] || 'نهاية'); added++; }
        });
      });
      LS.set('trophies', t);
    }
    // أعلى نتيجة لكل قصة
    if (d.best_scores && typeof d.best_scores === 'object') {
      const b = LS.get('best_scores', {});
      Object.keys(d.best_scores).forEach(sid => {
        const v = Number(d.best_scores[sid]) || 0;
        if (!b[sid] || v > b[sid]) b[sid] = v;
      });
      LS.set('best_scores', b);
    }
    // الإحصاءات
    if (d.stats && typeof d.stats === 'object') {
      const s = getStats();
      s.runs = Math.max(s.runs || 0, Number(d.stats.runs) || 0);
      s.best = Math.max(s.best || 0, Number(d.stats.best) || 0);
      if (d.stats.played && typeof d.stats.played === 'object') {
        s.played = s.played || {};
        Object.keys(d.stats.played).forEach(sid => {
          s.played[sid] = Math.max(s.played[sid] || 0, Number(d.stats.played[sid]) || 0);
        });
      }
      LS.set('stats', s);
    }
    // أيام اللعب (عشان سلسلة الأيام تفضل موجودة بعد الاستعادة)
    if (Array.isArray(d.play_days)) {
      const set = {};
      (LS.get('play_days', []) || []).forEach(x => { set[String(x)] = 1; });
      d.play_days.forEach(x => { set[String(x)] = 1; });
      LS.set('play_days', Object.keys(set).sort().slice(-120));
    }
    // أوسمة الأسبوع
    if (d.weekly_medals && typeof d.weekly_medals === 'object') {
      const m = getMedals();
      Object.keys(d.weekly_medals).forEach(w => {
        const rec = d.weekly_medals[w];
        if (!rec || typeof rec !== 'object') return;
        if (!m[w] || (Number(rec.score) || 0) > (m[w].score || 0)) m[w] = rec;
      });
      LS.set('weekly_medals', m);
    }
    // أرقام التحديات
    ['challenge_best', 'weekly_best', 'case_best'].forEach(k => {
      const rec = d[k];
      if (!rec || typeof rec !== 'object') return;
      const cur = LS.get(k, null);
      if (!cur || (Number(rec.score) || 0) > (cur.score || 0)) LS.set(k, rec);
    });
    // الشارات
    if (Array.isArray(d.badges_seen)) {
      const seen = LS.get('badges_seen', []);
      const set = seen.slice();
      d.badges_seen.forEach(id => { if (set.indexOf(id) === -1) set.push(String(id)); });
      LS.set('badges_seen', set);
    }
    return added;
  }

  function restoreFromCode(raw) {
    let s = String(raw || '').trim().replace(/\s+/g, '');
    if (!s) return 'الصق كود من جهاز تاني الأول، وبعدين اضغط «استعد التقدّم»';
    if (s.indexOf(BACKUP_PREFIX) === 0) s = s.slice(BACKUP_PREFIX.length);
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    let data;
    try { data = JSON.parse(b64decode(s)); } catch (e) { return 'الكود مش مفهوم — اتأكد إنك نسخته كامل من غير ما ينقص حرف'; }
    if (!data || data.v !== 1 || !data.d || typeof data.d !== 'object') return 'الكود ده مش من النسخة دي من التطبيق';
    const added = mergeProgress(data.d);
    refreshStats(0);
    renderHome();
    return added > 0 ? 'ok:' + added : 'ok:0';
  }

  function openBackup() {
    const out = $('backup-out');
    out.value = backupCode();
    $('backup-summary').textContent = backupSummary();
    const msg = $('backup-msg');
    msg.hidden = true; msg.textContent = ''; msg.className = 'muted';
    $('backup-in').value = '';
    $('backup-modal').hidden = false;
  }

  /* ====== التنقّل بين الشاشات ====== */
  function show(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    $(id).classList.add('active');
    window.scrollTo(0, 0);
  }
  function toast(msg, ms) {
    const t = $('toast');
    /* على الموبايل التوست ينزل تحت الشريط العلوي بدل ما يغطيه،
       وفي شاشة النهاية ينزل تحت خالص لأن أيقونة النهاية في النص العلوي */
    try {
      const endScreen = document.getElementById('screen-ending');
      if (endScreen && endScreen.classList.contains('active')) {
        /* شاشة النهاية: التوست يبقى سطر في الكارت نفسه تحت الشارة — مش طايف فوق أي حاجة */
        t.style.top = ''; t.style.bottom = '';
        t.classList.add('toast-inline');
        const card = endScreen.querySelector('.ending-card');
        const badge = endScreen.querySelector('#ending-badge');
        if (card && t.parentElement !== card) { if (badge) badge.after(t); else card.insertBefore(t, card.firstChild); }
      } else if (window.matchMedia && window.matchMedia('(max-width:520px)').matches) {
        t.style.bottom = '';
        const bar = document.querySelector('.screen.active .game-topbar');
        t.style.top = bar ? Math.round(bar.getBoundingClientRect().bottom + 8) + 'px' : '';
      } else {
        t.style.bottom = ''; t.style.top = '';
        if (t.classList.contains('toast-inline')) {
          t.classList.remove('toast-inline');
          if (t.parentElement !== document.body) document.body.appendChild(t);
        }
      }
    } catch (e) { t.style.top = ''; t.style.bottom = ''; }
    t.textContent = msg; t.hidden = false;
    clearTimeout(t._h);
    t._h = setTimeout(() => { t.hidden = true; }, ms || 2600);
  }
  window.IMA.toast = toast;

  /* ====== الرئيسية ====== */
  function countEndings(story) { return endingsOf(story).length; }

  function storyCard(story, custom) {
    const card = document.createElement('div');
    card.className = 'story-card card';
    const trophies = getTrophies();
    const best = LS.get('best_scores', {});
    const found = trophies[story.id] ? Object.keys(trophies[story.id]).length : 0;
    const total = countEndings(story);
    const builtins = window.BUILTIN_STORIES || [];
    const isNew = !custom && builtins.indexOf(story) >= Math.max(0, builtins.length - 2);
    // هل فيه تقدّم محفوظ لهذه القصة بالتحديد؟ (بطاقة القصة بتوريك إنك بدأت ومش مكمّل)
    const saveNow = Engine.hasSave();
    const canResume = !!saveNow && (saveNow.visited || 0) > 0 &&
      (custom ? saveNow.customId === story.id : (!saveNow.customId && saveNow.storyId === story.id));
    card.innerHTML =
      '<div class="story-cover" style="background:linear-gradient(140deg,' + safeGrad(story.cover && story.cover.grad)[0] + ',' + safeGrad(story.cover && story.cover.grad)[1] + ')">' +
        window.IMA_coverArt(story) + '<span class="play-badge">' + (canResume ? '▶ كمّل' : '▶ ابدأ') + '</span>' +
      '</div>' +
      '<div class="story-body"><h3>' + esc(story.title) + '</h3><p>' + esc(story.desc) + '</p>' +
      '<div class="story-meta">' +
        '<span class="chip">⏱ حوالي ' + story.minutes + ' دقيقة</span>' +
        '<span class="chip">📶 ' + story.difficulty + '</span>' +
        '<span class="chip' + (found === total ? ' done' : '') + '">🏆 <bdi dir="ltr">' + found + '/' + total + '</bdi> نهايات</span>' +
        (best[story.id] ? '<span class="chip done">⭐ أفضل نتيجة: ' + best[story.id] + '</span>' : '') +
        (canResume ? '<span class="chip resume">⏸ عندك لعب محفوظ · ' + (saveNow.visited || 0) + ' قرار</span>' : '') +
        (isNew ? '<span class="chip done">🆕 جديد</span>' : '') +
        (custom ? '<span class="chip">✍️ من كتابتك</span>' : '') +
      '</div>' +
      (total > 0 ? '<div class="story-progress" title="' + found + ' من ' + total + ' نهاية"><span style="width:' + Math.round(found / total * 100) + '%"></span></div>' : '') +
      '</div>';
    card.setAttribute('role', 'button');
    card.tabIndex = 0;
    card.setAttribute('aria-label', (canResume ? 'كمّل قصة ' : 'ابدأ قصة ') + story.title);
    // لو فيه تقدّم محفوظ: نفتح القصة ونكمّل من نفس المشهد بدل ما نبدأ من الأول
    const resumeCard = () => {
      if (card.classList.contains('loading')) return;
      card.classList.add('loading');
      const go = () => {
        card.classList.remove('loading');
        if (resumeInto(story, custom ? story.id : null)) return;
        openStory(story, custom ? story.id : null, card);
      };
      if (custom || storyLoaded(story)) { go(); return; }
      loadStory(story).then(go).catch(() => {
        card.classList.remove('loading');
        toast('⚠ مش قادر أحمّل القصة — اتأكد من الإنترنت وجرّب تاني', 4000);
      });
    };
    const start = () => { Sound.click(); if (canResume) { resumeCard(); return; } openStory(story, custom ? story.id : null, card); };
    card.addEventListener('click', start);
    card.addEventListener('keydown', e => {
      if (e.target === card && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) { e.preventDefault(); start(); }
    });
    const info = document.createElement('button');
    info.type = 'button';
    info.className = 'card-info';
    info.setAttribute('aria-label', 'تفاصيل قصة ' + story.title);
    info.title = 'تفاصيل القصة';
    info.textContent = 'ℹ';
    info.addEventListener('click', e => { e.stopPropagation(); Sound.click(); openDetail(story); });
    card.appendChild(info);
    return card;
  }

  function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  /* ====== R69: الأرقام لاتينية زي باقي الموقع ======
     دالة تنسيق واحدة (toArabic) بتاخد أي قيمة وترجّعها نص نضيف: بتحوّل أي رقم
     عربي هندي للاتيني وبتشيل التلدة، من غير أي تحويل عكسي. والمراقب
     بيمرّرها على أي نص بيتضاف للصفحة، من غير ما يلمس الإدخال أو الأكواد. */
  function toArabic(str) {
    return String(str == null ? '' : str)
      .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
      .replace(/[~\u223C\u02DC]/g, '');
  }
  const AR_SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1 };
  const NEEDS_FIX = /[\u0660-\u0669~\u223C\u02DC]/;
  function normalizeNumbers(root) {
    const host = root || document.body;
    if (!host) return;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!NEEDS_FIX.test(n.nodeValue || '')) return NodeFilter.FILTER_REJECT;
        let p = n.parentNode;
        while (p && p !== document.body) {
          if (p.nodeType === 1 && AR_SKIP[p.tagName]) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const hits = [];
    while (walker.nextNode()) hits.push(walker.currentNode);
    hits.forEach(n => { const v = toArabic(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
  }
  function startNumberFormat() {
    normalizeNumbers(document.body);
    if (typeof MutationObserver !== 'function') return;
    const obs = new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'characterData') {
          if (NEEDS_FIX.test(m.target.nodeValue || '')) normalizeNumbers(m.target.parentNode);
        } else {
          for (const n of m.addedNodes) {
            if (n.nodeType === 1) normalizeNumbers(n);
            else if (n.nodeType === 3 && NEEDS_FIX.test(n.nodeValue || '')) normalizeNumbers(n.parentNode);
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  window.IMA_toArabic = toArabic;

  /* ====== الشارات ====== */
  const BADGES = [
    { id: 'first', icon: '🥇', name: 'أول نهاية', desc: 'وصلت إلى نهاية أول مغامرة', test: c => c.endings >= 1 },
    { id: 'ten', icon: '🏅', name: 'جامع النهايات', desc: 'اكتشفت 10 نهايات مختلفة', test: c => c.endings >= 10 },
    { id: 'master', icon: '👑', name: 'سيد قصة', desc: 'اكتشفت كل نهايات قصة واحدة', test: c => c.allOne },
    { id: 'runs10', icon: '🎮', name: 'لاعب', desc: 'لعبت 10 جولات', test: c => c.runs >= 10 },
    { id: 'runs50', icon: '🔥', name: 'مدمن مغامرات', desc: 'لعبت 50 جولة', test: c => c.runs >= 50 },
    { id: 'score200', icon: '⭐', name: 'نتيجة عالية', desc: 'وصلت إلى 200 نقطة في مغامرة', test: c => c.best >= 200 },
    { id: 'daily', icon: '🎯', name: 'تحدي اليوم', desc: 'لعبت تحدي اليوم أو الأسبوع أو قضية اليوم حتى نهايتها', test: c => !!LS.get('challenge_best', null) || !!LS.get('weekly_best', null) || !!LS.get('case_best', null) },
    { id: 'writer', icon: '✍️', name: 'كاتب', desc: 'كتبت قصة خاصة بك', test: c => c.stories >= 1 },
    { id: 'explorer', icon: '🧭', name: 'مستكشف', desc: 'لعبت كل القصص الجاهزة', test: c => c.playedAll },
    { id: 'shortpath', icon: '⚡', name: 'أقل عدد قرارات', desc: 'وصلت لأقل عدد قرارات ممكن في قصة', test: c => c.perfect >= 1 },
    { id: 'ends25', icon: '🎖️', name: 'ربع الطريق', desc: 'اكتشفت 25 نهاية', test: c => c.endings >= 25 },
    { id: 'ends50', icon: '🏆', name: 'نص الطريق', desc: 'اكتشفت 50 نهاية', test: c => c.endings >= 50 },
    { id: 'endsAll', icon: '🌟', name: 'جامع النهايات كلها', desc: 'اكتشفت كل نهايات كل القصص', test: c => c.total > 0 && c.endings >= c.total },
    { id: 'week', icon: '📅', name: 'أسبوع كامل', desc: 'لعبت 7 أيام على التوالي', test: c => c.streak >= 7 }
  ];

  function badgeCtx() {
    const s = getStats();
    let found = 0, allOne = false, total = 0;
    window.BUILTIN_STORIES.forEach(st => {
      const ends = endingsOf(st).length;
      const got = getTrophies()[st.id] ? Object.keys(getTrophies()[st.id]).length : 0;
      found += got; total += ends;
      if (ends && got >= ends) allOne = true;
    });
    const played = s.played || {};
    return {
      endings: found, total, allOne, runs: s.runs || 0, best: s.best || 0, streak: playStreak(),
      perfect: Object.keys(LS.get('perfect_paths', {}) || {}).length,
      stories: (LS.get('my_stories', []) || []).length,
      playedAll: window.BUILTIN_STORIES.length > 0 && window.BUILTIN_STORIES.every(st => played[st.id])
    };
  }

  function renderBadges() {
    const grid = $('badge-grid');
    if (!grid) return 0;
    const ctx = badgeCtx();
    grid.innerHTML = '';
    let on = 0;
    BADGES.forEach(b => {
      const unlocked = !!b.test(ctx);
      if (unlocked) on++;
      const el = document.createElement('div');
      el.className = 'badge' + (unlocked ? ' on' : ' locked');
      el.innerHTML = '<div class="b-icon">' + (unlocked ? b.icon : '🔒') + '</div><b>' + b.name + '</b><span>' + b.desc + '</span>';
      grid.appendChild(el);
    });
    const t = $('badge-title');
    if (t) t.innerHTML = '🎖 الشارات (<bdi dir="ltr">' + on + '/' + BADGES.length + '</bdi>)';
    return on;
  }

  function announceNewBadges() {
    const ctx = badgeCtx();
    const now = BADGES.filter(b => b.test(ctx)).map(b => b.id);
    const seen = LS.get('badges_seen', []);
    const fresh = now.filter(id => seen.indexOf(id) === -1);
    LS.set('badges_seen', now);
    if (fresh.length) {
      const b = BADGES.find(x => x.id === fresh[0]);
      if (b) setTimeout(() => toast('شارة جديدة: ' + b.name, 3400), 1000);
    }
  }

  /* ====== تصفية القصص ====== */
  let storyFilter = 'all';
  const FILTERS = [
    { id: 'all', label: 'الكل' },
    { id: 'short', label: '⏱ ≤ 15 دقيقة' },
    { id: 'long', label: '🕰 ≥ 18 دقيقة' },
    { id: 'mid', label: '🌿 متوسطة' },
    { id: 'hard', label: '🔥 صعبة' }
  ];
  function filterStories(list) {
    return list.filter(s => {
      if (storyFilter === 'short') return s.minutes <= 15;
      if (storyFilter === 'long') return s.minutes >= 18;
      if (storyFilter === 'mid') return s.difficulty === 'متوسطة';
      if (storyFilter === 'hard') return s.difficulty === 'صعبة';
      return true;
    });
  }
  function renderFilterRow() {
    const row = $('story-filter');
    if (!row) return;
    row.innerHTML = '';
    FILTERS.forEach(f => {
      const b = document.createElement('button');
      b.className = 'filter-chip' + (storyFilter === f.id ? ' active' : '');
      b.textContent = f.label;
      b.addEventListener('click', () => { Sound.click(); storyFilter = f.id; renderHome(); });
      row.appendChild(b);
    });
  }

  /* ====== تحدي اليوم ====== */
  function dayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function dailyStory() {
    const list = window.BUILTIN_STORIES;
    return list[hashStr('daily-' + dayKey()) % list.length];
  }
  function dailyBest() {
    const b = LS.get('challenge_best', null);
    return (b && b.date === dayKey()) ? b : null;
  }
  /* ====== تحدي الأسبوع ====== */
  function weekKey() {
    const d = new Date();
    const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const day = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - day);
    const yStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    const week = Math.ceil((((t - yStart) / 86400000) + 1) / 7);
    return t.getUTCFullYear() + '-W' + String(week).padStart(2, '0');
  }
  function weeklyStory() {
    const list = window.BUILTIN_STORIES;
    return list[hashStr('weekly-' + weekKey()) % list.length];
  }
  function weeklyBest() {
    const b = LS.get('weekly_best', null);
    return (b && b.week === weekKey()) ? b : null;
  }

  let challengeTab = 'daily';
  function challengeInfo() {
    if (challengeTab === 'case') {
      const story = caseStory();
      const loaded = storyLoaded(story);
      return {
        story: story, kind: 'case', key: dayKey(), best: caseBest(),
        clues: loaded ? caseDailyClues(story, dayKey()) : [],
        note: 'نفس القضية كل يوم، لكن الأدلة اللي بتوصل للنيابة قبل ما تبدأ بتتغيّر. طريق مختلف كل ليلة، ونفس الحقيقة في الآخر.',
        btn: '▶ افتح قضية اليوم', bestLabel: 'أفضل نتيجتك اليوم', emoji: '🔍'
      };
    }
    if (challengeTab === 'weekly') {
      return {
        story: weeklyStory(), kind: 'weekly', key: weekKey(), best: weeklyBest(),
        note: 'قصة واحدة لكل اللاعبين طول الأسبوع، بنفس رميات الحظ. الرقم القياسي بيتصفّر مع كل أسبوع جديد.',
        btn: '▶ العب تحدي الأسبوع', bestLabel: 'أفضل نتيجتك هذا الأسبوع', emoji: null
      };
    }
    return {
      story: dailyStory(), kind: 'daily', key: dayKey(), best: dailyBest(),
      note: 'كل اللاعبين اليوم على نفس القصة ونفس رميات الحظ. لا حفظ ولا محاولة ثانية… نفس البذرة للجميع.',
      btn: '▶ العب تحدي اليوم', bestLabel: 'أفضل نتيجتك اليوم', emoji: null
    };
  }

  function renderDaily() {
    const wrap = $('daily-wrap');
    if (!wrap) return;
    const info = challengeInfo();
    const story = info.story, best = info.best;
    wrap.innerHTML = '';
    if (!story) return;
    const tab = (id, label) => '<button type="button" class="daily-tab' + (challengeTab === id ? ' active' : '') + '" data-tab="' + id + '" role="tab" aria-selected="' + (challengeTab === id) + '">' + label + '</button>';
    const cluesHtml = (info.clues && info.clues.length && story.evidence)
      ? '<div class="case-clues">' + info.clues.map(k => '<span class="clue-chip">🔍 ' + esc(story.evidence[k] || k) + '</span>').join('') + '</div>'
      : '';
    const card = document.createElement('div');
    card.className = 'daily-card card';
    card.innerHTML =
      '<div class="daily-tabs" role="tablist" aria-label="نوع التحدي">' +
        tab('daily', '🎯 تحدي اليوم') + tab('weekly', '📅 الأسبوع') + tab('case', '🔍 قضية اليوم') +
      '</div>' +
      '<div class="daily-main"><div class="daily-emoji" aria-hidden="true">' + (info.emoji || story.cover.emoji) + '</div>' +
      '<div class="daily-txt"><h3>' + esc(story.title) + '</h3><p>' + info.note + '</p>' + cluesHtml + '</div></div>' +
      '<div class="daily-foot">' +
        (best ? '<span class="chip done">⭐ ' + info.bestLabel + ': ' + best.score + '</span>' : '<span class="chip">لسه ما لعبتها</span>') +
        '<button class="btn btn-gold small" id="btn-daily-play">' + info.btn + '</button>' +
        (best ? '<button class="btn btn-ghost small" id="btn-daily-share">📤 شارك نتيجتك</button>' : '') +
      '</div>';
    wrap.appendChild(card);
    const shareBtn = wrap.querySelector('#btn-daily-share');
    if (shareBtn) shareBtn.addEventListener('click', () => {
      Sound.click();
      const kindLabel = challengeTab === 'weekly' ? 'تحدي الأسبوع' : challengeTab === 'case' ? 'قضية اليوم' : 'تحدي اليوم';
      const txt = 'لعبت «' + story.title + '» (' + kindLabel + ') في «اختار مغامرتك» وجبت ' + best.score + ' نقطة! جرّب أنت: ' + location.origin + location.pathname + '?story=' + encodeURIComponent(story.id);
      if (navigator.share) { navigator.share({ text: txt }).catch(() => {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(() => toast('نُسخ! شاركه أين تريد 📤')); }
      else toast(txt, 6000);
    });
    wrap.querySelectorAll('.daily-tab').forEach(b => b.addEventListener('click', () => {
      Sound.click(); challengeTab = b.dataset.tab; renderDaily();
    }));
    // في «قضية اليوم» محتاجين بيانات القصة عشان نعرض الأدلة اللي وصلت
    if (info.kind === 'case' && !storyLoaded(story)) {
      loadStory(story).then(() => { if (challengeTab === 'case') renderDaily(); }).catch(() => {});
    }
    const dailyBtn = $('btn-daily-play');
    dailyBtn.addEventListener('click', () => {
      Sound.click();
      const go = () => startChallenge(story, info.kind, info.key);
      if (storyLoaded(story)) { go(); return; }
      dailyBtn.disabled = true; dailyBtn.textContent = '⏳ جاري التحميل…';
      loadStory(story).then(() => { dailyBtn.disabled = false; dailyBtn.textContent = info.btn; go(); })
        .catch(() => { dailyBtn.disabled = false; dailyBtn.textContent = info.btn; toast('⚠ مش قادر أحمّل القصة — جرّب تاني', 4000); });
    });
  }

  function startChallenge(story, kind, key) {
    bumpRun(story.id);
    kind = kind || 'daily';
    key = key || (kind === 'weekly' ? weekKey() : dayKey());
    Engine.seed = hashStr('seed-' + kind + '-' + key + '-' + story.id) || 7;
    Engine.start(story, null);
    Engine._snaps = [];
    let clues = [];
    if (kind === 'case') {
      clues = caseDailyClues(story, key);
      if (clues.length) { clues.forEach(k => { Engine.flags[k] = true; }); Engine.save(); }
    }
    Engine.challengeKind = kind;
    Engine.challengeDate = key;
    $('game-story-name').textContent = story.title + ' · ' +
      (kind === 'weekly' ? 'تحدي الأسبوع' : kind === 'case' ? 'قضية اليوم' : 'تحدي اليوم');
    show('screen-game');
    renderNode(true);
    if (clues.length) toast('🔍 قضية اليوم: وصلك ' + clues.length + ' دليل قبل ما تبدأ — افتح لوحة الأدلة 📋', 4600);
  }

  function renderHome() {
    renderDaily();
    renderMedals();
    renderFilterRow();
    const list = $('story-list');
    list.innerHTML = '';
    const allStories = window.BUILTIN_STORIES || [];
    const newestFirst = allStories.length > 2
      ? allStories.slice(-2).concat(allStories.slice(0, -2))
      : allStories.slice();
    const shown = filterStories(newestFirst);
    shown.forEach(s => list.appendChild(storyCard(s, false)));
    if (!shown.length) {
      const empty = document.createElement('p');
      empty.className = 'muted';
      empty.textContent = 'مفيش قصة بالمواصفات دي — جرّب فلتر تاني.';
      list.appendChild(empty);
    }

    // بطاقة القصة العشوائية
    const rand = document.createElement('div');
    rand.className = 'story-card card';
    rand.innerHTML = '<div class="story-cover" style="background:linear-gradient(140deg,#2a3a4a,#0d1420)">' + window.IMA_coverArt({ id: '__random' }) + '<span class="play-badge">▶ جرّب حظك</span></div>' +
      '<div class="story-body"><h3>قصة عشوائية</h3><p>لا تعرف ماذا تلعب؟ دع القدر يختار لك مغامرة.</p>' +
      '<div class="story-meta"><span class="chip">🎲 مفاجأة</span></div></div>';
    rand.addEventListener('click', () => {
      Sound.dice();
      const s = window.BUILTIN_STORIES[Math.floor(Math.random() * window.BUILTIN_STORIES.length)];
      openStory(s, null, rand);
    });
    list.appendChild(rand);

    const mine = LS.get('my_stories', []);
    const myList = $('my-story-list');
    myList.innerHTML = '';
    mine.forEach(s => myList.appendChild(storyCard(s, true)));

    // زر الاستكمال
    const save = Engine.hasSave();
    $('btn-continue').hidden = !save;
    // زائر جديد: زر واحد يبدأ فورًا بأسهل وأقصر قصة، بدل ما يمسك يقلّب في القائمة
    const quick = $('btn-quick');
    if (quick) {
      const rank = { 'سهلة': 0, 'متوسطة': 1, 'صعبة': 2 };
      const pick = window.BUILTIN_STORIES.slice().sort((x, y) =>
        ((rank[x.difficulty] || 0) - (rank[y.difficulty] || 0)) || ((x.minutes || 99) - (y.minutes || 99)))[0];
      quick._story = pick;
      const seen = Object.keys(getTrophies()).length > 0 || (getStats().runs || 0) > 0;
      quick.hidden = !!save || !pick || !!seen;
      if (pick) quick.textContent = '▶ ابدأ بأسهل قصة: ' + pick.title + ' (حوالي ' + pick.minutes + ' دقيقة)';
    }
    if (save) $('btn-continue').textContent = '▶ أكمل: ' + (save.storyTitle || 'مغامرتك الأخيرة');

    // قاعة النهايات
    const tr = $('trophy-room');
    let foundAll = 0, totalAll = 0;
    window.BUILTIN_STORIES.forEach(st => {
      const got = getTrophies()[st.id] || {};
      endingsOf(st).forEach(e => { totalAll++; if (got[e.id]) foundAll++; });
    });
    /* شريحة سلسلة الأيام فوق شريط الأقسام */
    const streakNow = playStreak();
    const streakBest = Math.max(LS.get('streak_best', 0) || 0, streakNow);
    if (streakBest > streakNow) LS.set('streak_best', streakBest);
    let sc = document.getElementById('streak-chip');
    if (streakNow > 1) {
      if (!sc) {
        sc = document.createElement('div');
        sc.id = 'streak-chip';
        sc.className = 'streak-chip';
        const nav = document.getElementById('home-nav');
        nav.parentNode.insertBefore(sc, nav);
      }
      sc.hidden = false;
      sc.textContent = '\uD83D\uDD25 سلسلة ' + streakNow + ' أيام متتالية' +
        (streakBest > streakNow ? ' — أطول سلسلة: ' + streakBest + ' يوم' : '');
    } else if (sc) {
      sc.hidden = true;
    }

    const tt = $('trophy-title');
    if (tt) tt.innerHTML = '🏆 النهايات التي اكتشفتها (<bdi dir="ltr">' + foundAll + '/' + totalAll + '</bdi>)';
    tr.innerHTML = '';
    const trophyItems = [];
    window.BUILTIN_STORIES.forEach(story => {
      const got = getTrophies()[story.id] || {};
      endingsOf(story).forEach(e => {
        const found = got[e.id];
        const el = document.createElement('div');
        el.className = 'trophy' + (found ? '' : ' locked');
        el.innerHTML = '<div class="t-icon">' + (found ? e.icon : '❓') + '</div><b>' +
          (found ? esc(String(e.title || '').replace(/^نهاية: ?/, '').replace(/^النهاية الحقيقية: ?/, '')) : (e.secret ? 'نهاية سرية' : 'نهاية مجهولة')) +
          '</b><span class="muted">' + esc(story.title) + '</span>' + (e.secret && !found ? '<span class="t-secret">سرّية</span>' : '');
        trophyItems.push(el);
      });
    });
    /* قاعة النهايات كانت 100 كارت = صفحة طويلة جدًا، فبنعرض 12 وزر يفتح الباقي */
    const TROPHY_LIMIT = 12;
    (trophyExpanded ? trophyItems : trophyItems.slice(0, TROPHY_LIMIT)).forEach(el => tr.appendChild(el));
    let moreBtn = document.getElementById('trophy-more');
    if (!moreBtn) {
      moreBtn = document.createElement('button');
      moreBtn.id = 'trophy-more';
      moreBtn.type = 'button';
      moreBtn.className = 'btn btn-ghost small trophy-more';
      tr.parentNode.insertBefore(moreBtn, tr.nextSibling);
      moreBtn.addEventListener('click', () => { trophyExpanded = !trophyExpanded; renderHome(); });
    }
    if (trophyItems.length > TROPHY_LIMIT) {
      moreBtn.hidden = false;
      moreBtn.textContent = trophyExpanded
        ? 'اطوِ القائمة'
        : 'شوف كل النهايات (' + trophyItems.length + ')';
    } else {
      moreBtn.hidden = true;
    }

    // كمّل اللي فاضل: أضعف قصة في النهايات المكتشفة
    const flBtn = $('btn-finish-left'), flNote = $('finish-left-note');
    if (flBtn) {
      let pick = null, pickLeft = 0, pickRatio = 2;
      window.BUILTIN_STORIES.forEach(st => {
        const got = getTrophies()[st.id] || {};
        const all = endingsOf(st);
        const f = all.filter(e => got[e.id]).length;
        if (f >= all.length) return;
        const r = f / all.length;
        if (r < pickRatio) { pickRatio = r; pick = st; pickLeft = all.length - f; }
      });
      if (pick) {
        flBtn.hidden = false;
        flBtn.textContent = '🧩 كمّل «' + pick.title + '» — فاضل ' + pickLeft;
        flBtn.onclick = function () { openStory(pick); };
        if (flNote) flNote.textContent = '';
      } else {
        flBtn.hidden = true;
        if (flNote) flNote.textContent = '🎉 جمعت كل النهايات في كل القصص.';
      }
    }

    renderBadges();

    // شريط الإحصاءات
    const strip = $('stats-strip');
    if (strip) {
      const s = getStats();
      const days = (LS.get('play_days', []) || []).length;
      const pct = totalAll ? Math.round(foundAll / totalAll * 100) : 0;
      strip.innerHTML =
        '<div class="stat-pill"><b>' + (s.runs || 0) + '</b><span>جولة</span></div>' +
        '<div class="stat-pill"><b><bdi dir="ltr">' + foundAll + '/' + totalAll + '</bdi></b><span>نهاية</span></div>' +
        '<div class="stat-pill"><b>' + pct + '%</b><span>إنجاز</span></div>' +
        '<div class="stat-pill"><b>' + days + '</b><span>يوم لعب</span></div>' +
        '<div class="stat-pill"><b>' + playStreak() + '</b><span>سلسلة أيام</span></div>' +
        '<div class="stat-pill"><b>' + (s.best || 0) + '</b><span>أفضل نتيجة</span></div>';
    }
  }

  /* ====== أرشيف القصص ====== */
  let archiveQuery = '';
  let archiveSort = 'default';
  const ARCHIVE_SORTS = [
    { id: 'default', label: '📚 كل القصص' },
    { id: 'progress', label: '🏁 الأقرب لاكتمال' },
    { id: 'short', label: '⏱ الأقصر' },
    { id: 'long', label: '🕰 الأطول' },
    { id: 'hard', label: '🔥 الأصعب' }
  ];

  /* تطبيع عربي بسيط للبحث: شيل التشكيل والتطويل ووحّد الألف والياء والتاء المربوطة */
  function normalizeAr(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim();
  }

  function storyProgress(story) {
    const got = getTrophies()[story.id] || {};
    const ends = endingsOf(story);
    const found = ends.filter(e => got[e.id]).length;
    return { found: found, total: ends.length, pct: ends.length ? Math.round(found / ends.length * 100) : 0 };
  }

  function archiveList() {
    const q = normalizeAr(archiveQuery);
    let list = window.BUILTIN_STORIES.slice();
    if (q) {
      list = list.filter(s => normalizeAr(s.title).indexOf(q) >= 0 || normalizeAr(s.desc).indexOf(q) >= 0);
    }
    if (archiveSort === 'progress') list.sort((a, b) => storyProgress(b).pct - storyProgress(a).pct);
    else if (archiveSort === 'short') list.sort((a, b) => a.minutes - b.minutes);
    else if (archiveSort === 'long') list.sort((a, b) => b.minutes - a.minutes);
    else if (archiveSort === 'hard') {
      const rank = s => (s.difficulty === 'صعبة' ? 0 : s.difficulty === 'متوسطة' ? 1 : 2);
      list.sort((a, b) => rank(a) - rank(b));
    }
    return list;
  }

  function archiveCard(story) {
    const p = storyProgress(story);
    const best = (LS.get('best_scores', {}) || {})[story.id] || 0;
    const card = document.createElement('div');
    card.className = 'archive-card card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', 'قصة ' + story.title + ' — ' + p.found + ' من ' + p.total + ' نهاية');
    card.innerHTML =
      '<div class="archive-cover" style="background:linear-gradient(140deg,' + safeGrad(story.cover && story.cover.grad)[0] + ',' + safeGrad(story.cover && story.cover.grad)[1] + ')">' +
        window.IMA_coverArt(story) +
        '<span class="ac-badge">' + (p.pct === 100 ? '🏆 مكتملة' : '🏆 <bdi dir="ltr">' + p.found + '/' + p.total + '</bdi> نهاية') + '</span>' +
        ((window.BUILTIN_STORIES || []).indexOf(story) >= Math.max(0, (window.BUILTIN_STORIES || []).length - 2) ? '<span class="ac-badge new-badge" style="inset-inline-start:12px;inset-inline-end:auto">🆕 جديد</span>' : '') +
      '</div>' +
      '<div class="archive-body"><h3>' + esc(story.title) + '</h3><p>' + esc(story.desc) + '</p>' +
        '<div class="story-meta">' +
          '<span class="chip">⏱ حوالي ' + story.minutes + ' دقيقة</span>' +
          '<span class="chip">📶 ' + esc(story.difficulty) + '</span>' +
          (best ? '<span class="chip done">⭐ ' + best + '</span>' : '') +
        '</div>' +
        '<div class="progress-track"><div class="progress-bar" style="width:' + p.pct + '%"></div></div>' +
        '<div class="progress-line"><span>اكتشفت ' + p.found + ' من ' + p.total + '</span><span>' + p.pct + '%</span></div>' +
      '</div>';
    const open = () => { Sound.click(); openDetail(story); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } });
    return card;
  }

  function renderArchive() {
    const grid = $('archive-grid');
    if (!grid) return;
    const sorts = $('archive-sort');
    sorts.innerHTML = '';
    ARCHIVE_SORTS.forEach(s => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter-chip' + (archiveSort === s.id ? ' active' : '');
      b.textContent = s.label;
      b.setAttribute('aria-pressed', String(archiveSort === s.id));
      b.addEventListener('click', () => { Sound.click(); archiveSort = s.id; renderArchive(); });
      sorts.appendChild(b);
    });

    let foundAll = 0, totalAll = 0;
    window.BUILTIN_STORIES.forEach(st => { const p = storyProgress(st); foundAll += p.found; totalAll += p.total; });
    const strip = $('archive-stats');
    if (strip) {
      strip.innerHTML =
        '<div class="stat-pill"><b>' + window.BUILTIN_STORIES.length + '</b><span>قصة</span></div>' +
        '<div class="stat-pill"><b>' + totalAll + '</b><span>نهاية</span></div>' +
        '<div class="stat-pill"><b><bdi dir="ltr">' + foundAll + '/' + totalAll + '</bdi></b><span>اكتشفتها</span></div>';
    }

    const list = archiveList();
    grid.innerHTML = '';
    list.forEach(st => grid.appendChild(archiveCard(st)));
    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'archive-empty';
      empty.textContent = 'مفيش قصة بالاسم ده. جرّب كلمة تانية أو ارجع للكل.';
      grid.appendChild(empty);
    }
    const sub = $('archive-sub');
    if (sub) sub.textContent = archiveQuery
      ? 'نتايج البحث: ' + list.length + ' قصة'
      : 'كل القصص في مكان واحد، بأغلفتها الكبيرة وتقدّمك في كل واحدة.';
  }

  function openArchive() {
    archiveQuery = '';
    const inp = $('archive-search');
    if (inp) inp.value = '';
    renderArchive();
    show('screen-archive');
    window.scrollTo({ top: 0 });
  }

  /* ====== قضية اليوم: نفس القضية بأدلة أولية مختلفة كل يوم ====== */
  function caseStory() {
    return window.BUILTIN_STORIES.find(s => s.id === 'case-23') || null;
  }

  /* دليلين بيتغيّروا كل يوم — محسوبين من تاريخ اليوم عشان كل اللاعبين ياخدوا نفس الأدلة */
  function caseDailyClues(story, key) {
    const ev = (story && story.evidence) || {};
    const keys = Object.keys(ev);
    if (keys.length < 3) return [];
    const h = hashStr('case-clues-' + (key || dayKey()));
    const n = keys.length;
    const i = h % n;
    const j = (i + 1 + ((h >>> 8) % (n - 1))) % n;
    return [keys[i], keys[j]];
  }

  function caseBest() {
    const b = LS.get('case_best', null);
    return (b && b.date === dayKey()) ? b : null;
  }

  /* ====== صفحة تفاصيل القصة ====== */
  function openDetail(story) {
    const trophies = getTrophies()[story.id] || {};
    const ends = endingsOf(story);
    const found = ends.filter(k => trophies[k]).length;
    const best = (LS.get('best_scores', {}) || {})[story.id] || 0;
    const played = ((getStats().played || {})[story.id] || 0);
    $('detail-cover').style.background = 'linear-gradient(140deg,' + safeGrad(story.cover && story.cover.grad)[0] + ',' + safeGrad(story.cover && story.cover.grad)[1] + ')';
    $('detail-emoji').innerHTML = window.IMA_coverArt(story);
    $('detail-title').textContent = story.title;
    $('detail-desc').textContent = story.desc;
    $('detail-meta').innerHTML =
      '<span class="chip">⏱ حوالي ' + story.minutes + ' دقيقة</span>' +
      '<span class="chip">📶 ' + story.difficulty + '</span>' +
      '<span class="chip' + (found === ends.length ? ' done' : '') + '">🏆 <bdi dir="ltr">' + found + '/' + ends.length + '</bdi> نهاية</span>' +
      (best ? '<span class="chip done">⭐ أفضل نتيجة: ' + best + '</span>' : '') +
      (played ? '<span class="chip">🎮 لعبتها ' + played + ' مرة</span>' : '');
    let goalEl = document.getElementById('detail-goal');
    if (!goalEl) {
      goalEl = document.createElement('div');
      goalEl.id = 'detail-goal';
      goalEl.className = 'ee-near';
      $('detail-meta').parentNode.insertBefore(goalEl, $('detail-meta').nextSibling);
    }
    const missing = ends.length - found;
    if (missing > 0) {
      const countTxt = '🎯 هدفك في القصة دي: فاضل ' + missing + (missing === 1 ? ' نهاية' : ' نهايات');
      goalEl.hidden = false;
      goalEl.innerHTML = countTxt;
      loadStory(story).then(function () {
        const near = nearestEnding(story, trophies);
        if (!near || !near.d) return;
        const hint = near.type === 'win' ? 'طريق حكيم' : near.type === 'death' ? 'طريق خطِر' : 'طريق متوازن';
        const minD2 = shortestDecisions(story);
        goalEl.innerHTML = countTxt + ' — أقربها على بُعد ' + decisionsWord(near.d) + ' (' + hint + ')' +
          (minD2 ? '<span style="display:block;margin-top:10px">⚡ أقل عدد قرارات للقصة: ' + minD2 + '</span>' : '');
        paintRoutes();
      }).catch(function () {});
    } else {
      const minAll = shortestDecisions(story);
      if (minAll) {
        goalEl.hidden = false;
        goalEl.innerHTML = '🏆 خلّصت كل نهايات القصة دي — ⚡ أقل عدد قرارات: ' + minAll;
      } else {
        goalEl.hidden = true;
        goalEl.innerHTML = '';
        loadStory(story).then(function () {
          const m = shortestDecisions(story);
          if (!m) return;
          goalEl.hidden = false;
          goalEl.innerHTML = '🏆 خلّصت كل نهايات القصة دي — ⚡ أقل عدد قرارات: ' + m;
        }).catch(function () {});
      }
    }
    const list = $('detail-endings');
    list.innerHTML = '';
    ends.forEach(n => {
      const got = !!trophies[n.id];
      const el = document.createElement('div');
      el.className = 'ending-row' + (got ? '' : ' locked');
      const title = String(n.title || '').replace(/^(النهاية الحقيقية: ?|نهاية: ?)/, '');
      const typeTxt = n.type === 'win' ? 'انتصار' : n.type === 'death' ? 'مأساة' : 'مفتوحة';
      el.innerHTML = '<span class="er-icon" aria-hidden="true">' + (got ? (n.icon || '🏁') : '❓') + '</span>' +
        '<span class="er-title">' + (got ? esc(title) : (n.secret ? 'نهاية سرية' : 'نهاية مجهولة')) + '</span>' +
        (got ? '<span class="er-type t-' + (n.type || 'open') + '">' + typeTxt + '</span>' : '') +
        (n.secret ? '<span class="er-secret">سرّية</span>' : '');
      list.appendChild(el);
    });

    /* سجل الطرق: كل مرة وصلت لنهاية، الطريق اللي مشيت فيه بيتحفظ هنا */
    const routesEl = $('detail-routes'), routesTitle = $('detail-routes-title');
    function paintRoutes() {
      if (!routesEl) return;
      const minD = shortestDecisions(story);
      const routes = (getRoutes()[story.id] || []).slice().reverse();
      if (routes.length) {
        const bestN = Math.min.apply(null, routes.map(r => (r.p || []).length));
        routesEl.innerHTML = '<div class="route-head">جرّبت ' + routes.length + ' ' +
          (routes.length === 1 ? 'طريق' : 'طرق') + ' في القصة دي' +
          (minD ? ' · ⚡ أقل عدد قرارات: ' + minD : '') + '</div>' +
          routes.map((r, i) => {
            const n = (r.p || []).length;
            const chrono = routes.slice().reverse();
            const firstTime = chrono.findIndex(x => x.e === r.e) === chrono.indexOf(r);
            const fastTag = (minD && n === minD)
              ? ' <span class="route-new" style="border-color:rgba(232,179,75,.6);color:#e8b34b">⚡ أقل عدد قرارات</span>'
              : (n === bestN && routes.length > 1 ? ' <span class="route-new">⚡ أفضل طريق لك</span>' : '');
            return '<div class="route-item">' +
              '<button type="button" class="route-row" data-route="' + i + '" aria-expanded="false">' +
                '<span class="route-ico" aria-hidden="true">' + ((window.Icon && window.Icon.svg) ? window.Icon.svg('flag') : '🏁') + '</span>' +
                '<span class="route-main"><b>' + esc(r.t) + '</b>' +
                  '<span class="route-sub">' + decisionsWord(n) + ' · ' + esc(routeDate(r.d)) + ' · النتيجة: ' + (r.s || 0) +
                    (firstTime ? ' <span class="route-new">نهاية جديدة</span>' : '') + fastTag + '</span>' +
                '</span>' +
                '<span class="route-caret" aria-hidden="true">▾</span>' +
              '</button>' +
              '<ol class="route-path" hidden>' + (r.p || []).map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
            '</div>';
          }).join('');
      } else {
        routesEl.innerHTML = '<p class="muted route-empty">لسه ما وصلتش لنهاية في القصة دي. أول ما توصل، الطريق اللي مشيت فيه هيتحفظ هنا وتقدر تشوفه في أي وقت.</p>';
      }
      if (routesTitle) routesTitle.hidden = false;
    }
    if (routesEl) {
      paintRoutes();
      if (!story.nodes) loadStory(story).then(paintRoutes).catch(function () {});
      if (!routesEl._wired) {
        routesEl._wired = true;
        routesEl.addEventListener('click', ev => {
          const b = ev.target && ev.target.closest ? ev.target.closest('[data-route]') : null;
          if (!b) return;
          const item = b.parentNode;
          const ol = item ? item.querySelector('.route-path') : null;
          const open = b.getAttribute('aria-expanded') === 'true';
          b.setAttribute('aria-expanded', open ? 'false' : 'true');
          if (ol) ol.hidden = open;
          if (item) item.classList.toggle('open', !open);
        });
      }
    }
    const sv = Engine.hasSave();
    const resumable = !!sv && !sv.customId && sv.storyId === story.id && (sv.visited || 0) > 0;
    detailStory = story;
    let hardBtn = document.getElementById('detail-hard');
    if (!hardBtn) {
      hardBtn = document.createElement('button');
      hardBtn.id = 'detail-hard';
      hardBtn.type = 'button';
      hardBtn.className = 'btn btn-ghost hard-btn';
      let wrapEl = document.getElementById('detail-hard-wrap');
      if (!wrapEl) {
        wrapEl = document.createElement('div');
        wrapEl.id = 'detail-hard-wrap';
        wrapEl.className = 'detail-hard-wrap';
        const goalEl = document.getElementById('detail-goal');
        if (goalEl && goalEl.parentNode) goalEl.parentNode.insertBefore(wrapEl, goalEl.nextSibling);
      }
      wrapEl.appendChild(hardBtn);
      hardBtn.addEventListener('click', () => {
        Sound.click();
        if (!detailStory) return;
        openStory(detailStory, null, null, true);
      });
    }
    hardBtn.textContent = 'تحدي بلا رجوع · ضعف النتيجة';
    let hardNote = document.getElementById('detail-hard-note');
    if (!hardNote) {
      hardNote = document.createElement('p');
      hardNote.id = 'detail-hard-note';
      hardNote.className = 'hard-note';
      hardNote.textContent = 'من غير رجوع لأي قرار ومن غير تلميحات، والنتيجة بتتضاعف.';
      const wrapEl2 = document.getElementById('detail-hard-wrap');
      if (wrapEl2) wrapEl2.appendChild(hardNote);
    }
    $('detail-start').textContent = resumable ? '▶ كمّل من حيث وقفت' : '▶ ابدأ المغامرة';
    $('detail-start').onclick = () => {
      Sound.click();
      if (!resumable) { openStory(story, null, null); return; }
      loadStory(story).then(() => { if (!resumeInto(story, null)) openStory(story, null, null); })
        .catch(() => toast('⚠ مش قادر أحمّل القصة — اتأكد من الإنترنت وجرّب تاني', 4000));
    };
    show('screen-detail');
  }

  /* ====== أوسمة تحدي الأسبوع ====== */
  function getMedals() { return LS.get('weekly_medals', {}) || {}; }
  function addWeeklyMedal(week, rec) {
    const m = getMedals();
    if (m[week] && m[week].score >= rec.score) return false;
    m[week] = rec;
    LS.set('weekly_medals', m);
    return true;
  }
  function renderMedals() {
    const wrap = $('weekly-medals');
    if (!wrap) return 0;
    const m = getMedals();
    const weeks = Object.keys(m).sort().reverse().slice(0, 8);
    if (!weeks.length) { wrap.hidden = true; wrap.innerHTML = ''; return 0; }
    wrap.hidden = false;
    wrap.innerHTML = '<div class="medals-head"><b>🏅 أوسمة تحدّي الأسبوع</b><span class="muted">أفضل نتيجة كل أسبوع</span></div>' +
      '<div class="medals-row">' + weeks.map(w => {
        const r = m[w];
        const icon = r.score >= 150 ? '🥇' : '🏅';
        const label = String(w).replace('-W', ' · أسبوع ');
        return '<span class="medal" title="' + esc(r.title || '') + '"><span class="medal-ico">' + icon + '</span>' +
          '<span class="medal-w">' + label + '</span><b>' + r.score + '</b></span>';
      }).join('') + '</div>';
    return weeks.length;
  }

  /* ====== اللعب ====== */
  let typing = null;

  /* كمّل من التقدّم المحفوظ بدل ما تبدأ القصة من الأول */
  function resumeInto(story, customId) {
    if (!Engine.resume()) return false;
    Engine._snaps = [];
    Engine.seed = null;
    Engine.challengeDate = null;
    Engine.challengeKind = null;
    hintsLeft = 2;
    ensureHintBtn();
    paintHintBtn();
    $('game-story-name').textContent = Engine.story.title;
    show('screen-game');
    renderNode(true);
    if (hardMode()) {
      const tip = $('first-tip');
      if (tip) {
        const ft = tip.querySelector('.ft-text');
        if (ft) ft.textContent = HARD_TIP;
        tip.hidden = false;
      }
    }
    return true;
  }

  function startStory(story, customId, hard) {
    bumpRun(story.id);
    Engine._snaps = [];
    hintsLeft = 2;
    ensureHintBtn();
    Engine.seed = null;
    Engine.challengeDate = null;
    Engine.challengeKind = null;
    Engine.start(story, customId, hard);
    $('game-story-name').textContent = story.title;
    const oldFlag = document.getElementById('challenge-flag');
    if (oldFlag) oldFlag.remove();
    show('screen-game');
    renderNode(true);
    const tip = $('first-tip');
    if (tip) {
      const ft = tip.querySelector('.ft-text');
      if (hardMode()) {
        if (ft) ft.textContent = HARD_TIP;
        tip.hidden = false;
      } else {
        if (ft) ft.textContent = TIP_TEXT;
        const seen = !!LS.get('seen_tip', false);
        tip.hidden = seen;
        if (!seen) LS.set('seen_tip', true);
      }
    }
  }

  /* لوحة الأدلة: بتظهر في القصص اللي فيها أدلة (زي «الملف 23») */
  function renderEvidenceBtn() {
    const btn = $('btn-evidence');
    if (!btn) return 0;
    const ev = (Engine.story && Engine.story.evidence) || null;
    if (!ev) { btn.hidden = true; return 0; }
    const got = Object.keys(ev).filter(k => Engine.flags && Engine.flags[k]);
    btn.hidden = false;
    btn.textContent = '📋';
    btn.title = 'لوحة الأدلة (' + got.length + ' من ' + Object.keys(ev).length + ')';
    btn.setAttribute('aria-label', btn.title);
    return got.length;
  }
  function renderEvidencePanel() {
    const ev = (Engine.story && Engine.story.evidence) || {};
    const keys = Object.keys(ev);
    const list = $('evidence-list');
    const sub = $('evidence-sub');
    if (!list) return 0;
    const got = keys.filter(k => Engine.flags && Engine.flags[k]);
    const foundRows = got.map(k => '<div class="evidence-row">' +
      '<span class="ev-icon" aria-hidden="true">🔍</span>' +
      '<span class="ev-text">' + esc(ev[k]) + '</span></div>').join('');
    const missing = keys.length - got.length;
    const caseNote = Engine.challengeKind === 'case'
      ? '<div class="evidence-row" style="background:rgba(232,179,75,.1);border-color:rgba(232,179,75,.3)">' +
        '<span class="ev-icon" aria-hidden="true">🔍</span><span class="ev-text">دليلين من دول وصلوا النيابة الليلة قبل ما تبدأ، ضمن «قضية اليوم». باقي الأدلة عليك أنت.</span></div>'
      : '';
    const missingRows = keys.filter(k => !(Engine.flags && Engine.flags[k])).map(() =>
      '<div class="evidence-row locked"><span class="ev-icon" aria-hidden="true">❔</span>' +
      '<span class="ev-text">دليل لسه مجهول</span></div>').join('');
    list.innerHTML = caseNote + foundRows + missingRows + (missing > 0 ? ''
      : '<div class="evidence-row"><span class="ev-icon" aria-hidden="true">🏅</span>' +
        '<span class="ev-text">جمعت كل الأدلة اللي في القصة دي.</span></div>');
    if (sub) sub.textContent = got.length
      ? 'جمعت ' + got.length + ' من ' + keys.length + ' دليل. كل دليل بيفتح طريق في التحقيق.'
      : 'لسه ما جمعتش أي دليل. افحص المكان واسأل الناس.';
    return got.length;
  }

  let lastStats = null;
  /* الفرق (+15) بيفضل ملزوق في الشريحة 3 ثواني بعد القرار، مش 650ms */
  let fxHold = null, fxHoldTimer = null;
  function renderStats(animate) {
    const bar = $('stat-bar');
    bar.innerHTML = '';
    const prev = lastStats;
    const held = (!animate && fxHold && (Date.now() - fxHold.at < 3000)) ? fxHold.map : null;
    const newHold = {};
    (Engine.story.stats || []).forEach(d => {
      const v = Engine.stats[d.key] || 0;
      const old = prev ? (prev[d.key] || 0) : v;
      let delta = v - old;
      const first = animate && !!delta;
      if (first) newHold[d.key] = delta;
      if (!delta && held && held[d.key]) delta = held[d.key];
      const el = document.createElement('div');
      el.className = 'stat' + (first ? ' pulse' : '');
      let deltaHtml = '';
      if (delta) {
        deltaHtml = '<span class="s-delta' + (delta < 0 ? ' down' : '') + (first ? '' : ' hold') + '">' + (delta > 0 ? '+' : '−') + Math.abs(delta) + '</span>';
      }
      el.innerHTML = '<div class="s-name"><span>' + d.icon + ' ' + d.name + '</span><span class="s-val">' + v + deltaHtml + '</span></div>' +
        '<div class="s-track"><div class="s-fill" style="width:' + Math.round(v / d.max * 100) + '%;background:' + safeColor(d.color, '#e8b34b') + '"></div></div>';
      bar.appendChild(el);
    });
    lastStats = {};
    (Engine.story.stats || []).forEach(d => { lastStats[d.key] = Engine.stats[d.key] || 0; });
    if (animate && Object.keys(newHold).length) {
      fxHold = { at: Date.now(), map: newHold };
      if (fxHoldTimer) clearTimeout(fxHoldTimer);
      fxHoldTimer = setTimeout(() => { fxHold = null; fxHoldTimer = null; renderStats(false); }, 3050);
    }
  }

  function typeText(el, text, done) {
    if (typing) { clearInterval(typing); typing = null; }
    if (!LS.get('typewriter', true)) { el.textContent = text; el.onclick = null; if (done) done(); return; }
    el.textContent = '';
    let i = 0;
    typing = setInterval(() => {
      i += 2;
      el.textContent = text.slice(0, i);
      if (i % 24 === 0) Sound.page();
      if (i >= text.length) { clearInterval(typing); typing = null; if (done) done(); }
    }, 18);
    // نقرة تُكمل فورًا
    el.onclick = () => {
      if (typing) { clearInterval(typing); typing = null; el.textContent = text; if (done) done(); }
    };
  }

  /* ====== رجوع قرار واحد ======
     بنحتفظ بصورة من حالة اللعب قبل آخر اختيار (في الذاكرة بس، مش في localStorage)،
     وعشان كده لو اللاعب وصل لنهاية وحشة يقدر يرجع خطوة واحدة ويجرّب طريق تاني.
     استعمال واحد لكل نهاية: بعد ما يرجع، الصورة بتتمسح. */
  function snapBeforeChoice() {
    if (!Array.isArray(Engine._snaps)) Engine._snaps = [];
    Engine._snaps.push({
      nodeId: Engine.nodeId,
      stats: Object.assign({}, Engine.stats),
      flags: Object.assign({}, Engine.flags),
      history: (Engine.history || []).slice(),
      visited: Engine.visited
    });
    if (Engine._snaps.length > 80) Engine._snaps.shift();
  }

  /* رجوع لأي قرار في الرحلة (مش آخر قرار بس) */
  function restoreSnap(s) {
    Engine.nodeId = s.nodeId;
    Engine.stats = Object.assign({}, s.stats);
    Engine.flags = Object.assign({}, s.flags);
    Engine.history = (s.history || []).slice();
    Engine.visited = s.visited;
    Engine.save();
    show('screen-game');
    renderNode(false);
  }

  function rewindTo(i) {
    const snaps = Engine._snaps || [];
    const s = snaps[i];
    if (!s) return;
    Sound.click();
    Engine._snaps = snaps.slice(0, i);
    restoreSnap(s);
    toast('↩ رجعت للقرار رقم ' + (i + 1) + ' — جرّب طريق تاني', 3200);
  }

  function paintRewind() {
    const row = document.querySelector('#screen-ending .ending-primary') || document.querySelector('#screen-ending .ending-card .row.gap.center');
    if (!row) return;
    let btn = document.getElementById('btn-ending-rewind');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'btn-ending-rewind';
      btn.className = 'btn btn-ghost';
      btn.type = 'button';
      btn.textContent = '↩ ارجع قرار واحد';
      btn.addEventListener('click', rewindOne);
      row.insertBefore(btn, row.firstChild);
    }
    btn.hidden = hardMode() || !(Engine._snaps && Engine._snaps.length);
  }

  /* سطر «نهاية جديدة» / «وصلت النهاية دي قبل كده» تحت شارة النهاية */
  function paintDiscovery(story, ending, alreadyGot) {
    const badgeEl = $('ending-badge');
    if (!badgeEl || !badgeEl.parentNode) return;
    let disc = document.getElementById('ending-discovery');
    if (!disc) {
      disc = document.createElement('div');
      disc.id = 'ending-discovery';
      disc.className = 'ending-discovery';
      badgeEl.parentNode.insertBefore(disc, badgeEl.nextSibling);
    }
    const got = getTrophies()[story.id] || {};
    const all = endingsOf(story);
    const foundN = all.filter(e => got[e.id]).length;
    const ico = (window.Icon && window.Icon.svg) ? window.Icon.svg(alreadyGot ? 'flag' : 'sparkle') : (alreadyGot ? '🏁' : '✨');
    disc.className = 'ending-discovery' + (alreadyGot ? ' repeat' : '');
    disc.innerHTML = '<span class="d-ico" aria-hidden="true">' + ico + '</span>' +
      '<span class="d-txt"><b>' + (alreadyGot ? 'وصلت النهاية دي قبل كده' : 'نهاية جديدة!') + '</b>' +
        '<span class="d-sub">' + (alreadyGot
          ? 'الزرار اللي تحت بيرجّعك لأول قرار'
          : (ending && ending.secret ? 'دي النهاية السرّية من ' + all.length : (foundN === 1 ? 'دي أول نهاية من ' + all.length : 'دي النهاية رقم ' + foundN + ' من ' + all.length))) + '</span></span>';

    /* زرار «جرّب طريق تاني» لما تكون دي نهاية متكررة */
    const row = document.querySelector('#screen-ending .ending-primary') || document.querySelector('#screen-ending .ending-card .row.gap.center');
    if (!row) return;
    let retry = document.getElementById('btn-ending-retry');
    const canRetry = !hardMode() && alreadyGot && (Engine._snaps || []).length > 0;
    if (canRetry) {
      if (!retry) {
        retry = document.createElement('button');
        retry.id = 'btn-ending-retry';
        retry.type = 'button';
        retry.className = 'btn btn-ghost';
        retry.textContent = '↩ جرّب طريق تاني من أول قرار';
        retry.addEventListener('click', () => rewindTo(0));
      }
      if (!retry.parentNode) row.insertBefore(retry, row.firstChild);
      retry.hidden = false;
    } else if (retry) {
      retry.hidden = true;
    }
  }

  function rewindOne() {
    const snaps = Engine._snaps || [];
    if (!snaps.length) return;
    Sound.click();
    const s = snaps[snaps.length - 1];
    Engine._snaps = snaps.slice(0, snaps.length - 1);
    restoreSnap(s);
    paintRewind();
    toast('↩ رجعت قرار واحد للوراء — جرّب طريق تاني', 3200);
  }

  /* نص شرط الاختيار: لو الشرط قرار سابق، نقوله بلغة اللاعب بدل «حدث سابق» */
  function reqLabel(req, met) {
    if (!req) return '';
    const keys = Object.keys(req);
    const hasFlag = keys.some(k => k.startsWith('flag:'));
    const stats = keys.filter(k => !k.startsWith('flag:'));
    if (hasFlag && !stats.length) return met ? 'قرارك السابق فتح الطريق ده' : 'الطريق ده محتاج قرار سابق';
    const parts = stats.map(k => {
      const def = Engine.statDef(k);
      const name = def ? def.name : k;
      const cur = Math.round(Engine.stats[k] || 0);
      return met ? name + ' ' + cur + '/' + req[k] : name + ' ' + cur + '، محتاج ' + req[k];
    });
    if (hasFlag) parts.push(met ? 'قرارك السابق فتح الطريق ده' : 'الطريق ده محتاج قرار سابق');
    return parts.join(' · ');
  }

  function renderNode(isStart) {
    const node = Engine.node() || null;
    if (!node || node.ending || Engine.nodeId === '__death') return showEnding(node);
    $('scene-icon').textContent = node.icon || '📜';
    $('scene-title').textContent = node.title || '';
    renderStats();
    renderEvidenceBtn();
    const _pr = Math.round(Engine.progress() * 100);
    $('progress-fill').style.width = _pr + '%';
    const _pc = $('progress-pct'); if (_pc) _pc.textContent = _pr + '%';
    const _pw = $('progress-wrap'); if (_pw) _pw.hidden = (_pr <= 0);
    $('fx-log').innerHTML = '';
    const list = $('choice-list');
    list.innerHTML = '';
    typeText($('scene-text'), node.text, () => {
      node.choices.forEach((c, idx) => {
        const b = document.createElement('button');
        const met = Engine.reqMet(c.req);
        b.className = 'choice' + (met ? '' : ' locked');
        let html = esc(c.t);
        if (typeof c.chance === 'number' && c.chance < 1) html += '<span class="c-chance">🎲 نجاح ' + Math.round(c.chance * 100) + '٪</span>';
        if (c.req) html += '<span class="c-req ' + (met ? 'met' : 'unmet') + '">' + (met ? '✓ ' : '🔒 ') + reqLabel(c.req, met) + '</span>';
        b.innerHTML = html;
        b.title = 'اختصار لوحة المفاتيح: ' + (idx + 1);
        b.addEventListener('click', () => {
          if (!met) { Sound.bad(); toast('🔒 ' + reqLabel(c.req, false)); return; }
          snapBeforeChoice();
          const res = Engine.choose(idx);
          if (!res) return;
          if (res.roll) {
            Sound.dice();
            showFx(res.roll.ok
              ? [{ type: 'info', text: '🎲 رميت ' + res.roll.value + ' — نجحت!' }]
              : [{ type: 'down', text: '🎲 رميت ' + res.roll.value + ' — فشلت…' }]);
            setTimeout(() => afterChoice(res), 900);
          } else {
            afterChoice(res);
          }
        });
        list.appendChild(b);
      });
    });
    if (isStart) Sound.page();
  }

  function showFx(msgs) {
    const log = $('fx-log');
    log.innerHTML = '';
    msgs.forEach(m => {
      const s = document.createElement('span');
      s.className = 'fx ' + m.type;
      s.textContent = m.text;
      log.appendChild(s);
    });
    if (msgs.some(m => m.type === 'up')) Sound.good();
    else if (msgs.some(m => m.type === 'down')) Sound.bad();
  }

  function afterChoice(res) {
    haptic(12);
    const node = Engine.node();
    if (!node) return;
    if (node.ending || Engine.nodeId === '__death') { showEnding(node); return; }
    showFx(res.fxMsgs || []);
    renderStats(true);
    setTimeout(() => renderNode(false), (res.fxMsgs && res.fxMsgs.length) ? 650 : 0);
  }

  /* ====== النهاية ====== */
  /* أقصر طريق ممكن (بالقررات) لنهاية لسه ما وصلتهاش، مع احترام شروط الاختيارات.
     BFS على حالة اللعب (المكان + النقاط + الأعلام) لأن نفس المكان ممكن يتوصل له
     باختيارات مختلفة، والمسافة للنهاية بتتغير مع الحالة. لو الحالة كبرت أوي بنرجع 0. */
  function decisionsWord(n) {
    if (n === 1) return 'قرار واحد';
    if (n === 2) return 'قرارين';
    if (n >= 3 && n <= 10) return n + ' قرارات';
    return n + ' قرارًا';
  }

  /* R69: أقصر طريق ممكن — أقل عدد قرارات ممكن يوصّلك لنهاية في القصة.
     BFS على المشاهد من غير شروط (أقل مسافة نظرية)، وبتتحسب مرة واحدة وتتخزن. */
  const _minPath = {};
  function shortestDecisions(story) {
    if (!story || !story.nodes || !story.start) return 0;
    if (_minPath[story.id] != null) return _minPath[story.id];
    const nodes = story.nodes, seen = {}, q = [[story.start, 0]];
    seen[story.start] = 1;
    let best = 0;
    while (q.length) {
      const cur = q.shift(), id = cur[0], d = cur[1], n = nodes[id];
      if (!n) continue;
      if (n.ending) { best = d; break; }
      (n.choices || []).forEach(c => {
        [c.to, c.failTo].forEach(t => {
          if (!t || !nodes[t] || seen[t]) return;
          seen[t] = 1; q.push([t, d + 1]);
        });
      });
    }
    if (best > 0) _minPath[story.id] = best;
    return best;
  }

  /* أقرب نهاية لسه ما وصلتهاش: BFS على المشاهد (مسافة بالقرارات) */
  function nearestEnding(story, got) {
    try {
      const nodes = story.nodes || {};
      got = got || {};
      const seen = Object.create(null);
      const q = [{ id: story.start, d: 0, from: null }];
      seen[story.start] = 1;
      let guard = 0;
      while (q.length && guard++ < 20000) {
        const cur = q.shift();
        const n = nodes[cur.id];
        if (!n) continue;
        if (n.ending && cur.d > 0) {
          if (!got[cur.id]) {
            return {
              d: cur.d,
              id: cur.id,
              type: n.type || 'open',
              fromTitle: cur.from && nodes[cur.from] ? (nodes[cur.from].title || '') : ''
            };
          }
          continue;
        }
        (n.choices || []).forEach(c => {
          [c.to, c.failTo].forEach(to => {
            if (!to || !nodes[to] || seen[to]) return;
            seen[to] = 1;
            q.push({ id: to, d: cur.d + 1, from: cur.id });
          });
        });
      }
      return { d: 0, id: null, type: null, fromTitle: '' };
    } catch (e) { return { d: 0, id: null, type: null, fromTitle: '' }; }
  }

  /* ====== التلميح: أقرب نهاية لسه ما شفتهاش من المكان اللي إنت فيه ====== */
  let hintsLeft = 2;
  function hardMode() { return !!Engine.hard; }
  const HARD_TIP = 'تحدي بلا رجوع: النتيجة مضروبة في 2، ومفيش رجوع لأي قرار ولا تلميحات.';
  const TIP_TEXT = 'أول مرة؟ المؤشرات اللي فوق بتتغيّر مع كل اختيار، والاختيار المقفول 🔒 بيفتح لو عملت حاجة معيّنة قبل كده.';
  let detailStory = null;
  function nearestFromHere(story, fromId, got) {
    try {
      const nodes = story.nodes || {};
      got = got || {};
      const seen = Object.create(null);
      const q = [{ id: fromId, d: 0 }];
      seen[fromId] = 1;
      let guard = 0;
      while (q.length && guard++ < 20000) {
        const cur = q.shift();
        const n = nodes[cur.id];
        if (!n) continue;
        if (n.ending) {
          if (cur.d === 0) return { d: 0, id: cur.id, here: true };
          if (!got[cur.id]) return { d: cur.d, id: cur.id };
          continue;
        }
        (n.choices || []).forEach(c => {
          [c.to, c.failTo].forEach(to => {
            if (!to || !nodes[to] || seen[to]) return;
            seen[to] = 1;
            q.push({ id: to, d: cur.d + 1 });
          });
        });
      }
      return { d: 0, id: null };
    } catch (e) { return { d: 0, id: null }; }
  }
  function paintHintBtn() {
    const b = document.getElementById('btn-hint');
    if (!b) return;
    if (hardMode()) { b.hidden = true; return; }
    b.hidden = false;
    b.disabled = hintsLeft <= 0;
    b.classList.toggle('used', hintsLeft <= 0);
    b.textContent = hintsLeft > 0 ? 'تلميح (فاضل ' + hintsLeft + ')' : 'التلميحات خلصت';
  }
  function useHint() {
    const story = Engine.story;
    if (!story || hintsLeft <= 0) return;
    const got = getTrophies()[story.id] || {};
    const r = nearestFromHere(story, Engine.nodeId, got);
    haptic(15);
    Sound.click();
    if (!r.id) {
      toast('شفت كل نهايات القصة دي — مفيش تلميح تاني');
      hintsLeft = 0;
      paintHintBtn();
      return;
    }
    hintsLeft--;
    paintHintBtn();
    if (r.here) {
      toast('إنت واقف على نهاية، كمّل الاختيار اللي بيوصلك ليها');
      return;
    }
    toast('تلميح: أقرب نهاية لسه ما شفتهاش على بعد ' + decisionsWord(r.d) + ' من هنا');
  }
  function ensureHintBtn() {
    let b = document.getElementById('btn-hint');
    if (b) { paintHintBtn(); return b; }
    const scene = document.getElementById('scene');
    if (!scene) return null;
    b = document.createElement('button');
    b.type = 'button';
    b.id = 'btn-hint';
    b.className = 'btn btn-ghost hint-btn';
    b.setAttribute('aria-label', 'تلميح: أقرب نهاية لسه ما شفتهاش');
    scene.appendChild(b);
    b.addEventListener('click', useHint);
    paintHintBtn();
    return b;
  }

  /* ====== R63: الطريق اللي مانتهيتوش ======
     آخر قرار خده اللاعب، لو كان فيه اختيار تاني، بنوريه نصه وزرار بيرجّعه
     لنفس القرار عشان يجرّبه — من غير ما نحرق المشهد اللي هيوصله. */
  /* ====== R66: مقارنة النتيجة بأفضل نتيجة + القرب من أفضل طريق ====== */
  function paintCompare(story, score, prevBest) {
    const scoreEl = $('ending-score');
    if (!scoreEl || !scoreEl.parentNode) return;
    let box = document.getElementById('ending-compare');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ending-compare';
      box.className = 'ending-compare';
      scoreEl.parentNode.insertBefore(box, scoreEl.nextSibling);
    }
    const lines = [];
    if (prevBest > 0) {
      if (score > prevBest) {
        lines.push('<span class="cmp-up">+ ' + (score - prevBest) + '</span> عن أفضل نتيجة قبل كده (' + prevBest + ')');
      } else if (score < prevBest) {
        lines.push('أفضل نتيجتك في القصة دي: <b>' + prevBest + '</b>');
      } else {
        lines.push('جبت نفس أفضل نتيجة قبل كده (<b>' + prevBest + '</b>)');
      }
    }
    const routes = (getRoutes()[story.id] || []);
    const prevRoutes = routes.slice(0, Math.max(0, routes.length - 1));
    const bestRoute = prevRoutes.slice().sort((a, b) => (b.s || 0) - (a.s || 0))[0];
    const cur = (Engine.history || []).length;
    if (bestRoute && bestRoute.p && bestRoute.p.length && cur > 0) {
      const diff = cur - bestRoute.p.length;
      if (diff > 0) lines.push('كنت قريب: <b>' + diff + '</b> قرار من أفضل طريق');
      else if (diff === 0) lines.push('وصلت في نفس عدد قرارات أفضل طريق (<b>' + cur + '</b>)');
      else lines.push('أقصر من أفضل طريق بـ <b>' + (-diff) + '</b> قرار');
    }
    if (!lines.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = lines.join('<br>');
  }

  function altRouteInfo() {
    const snaps = Engine._snaps || [];
    if (!snaps.length) return null;
    const lastSnap = snaps[snaps.length - 1];
    const nodes = Engine.story && Engine.story.nodes;
    const node = nodes && nodes[lastSnap.nodeId];
    if (!node || !Array.isArray(node.choices) || !node.choices.length) return null;
    const hist = Engine.history || [];
    const h = hist[hist.length - 1];
    if (!h) return null;
    const chosen = node.choices.filter(c => c && c.t === h.text)[0];
    const other = node.choices.filter(c => c && c !== chosen && c.to)[0];
    if (!other || !other.t) return null;
    return { idx: snaps.length - 1, text: other.t };
  }

  function paintAltRoute() {
    if (hardMode()) {
      const old = document.getElementById('ending-alt');
      if (old) old.remove();
      return;
    }
    const pathEl = $('ending-path');
    if (!pathEl || !pathEl.parentNode) return;
    let box = document.getElementById('ending-alt');
    const info = altRouteInfo();
    if (!info) { if (box) box.remove(); return; }
    if (!box) {
      box = document.createElement('div');
      box.id = 'ending-alt';
      box.className = 'alt-route';
      pathEl.parentNode.insertBefore(box, pathEl);
    }
    const ico = (window.Icon && window.Icon.svg) ? window.Icon.svg('undo') : '';
    box.innerHTML = '<div class="alt-head">' + (ico ? '<span class="alt-ico" aria-hidden="true">' + ico + '</span>' : '') +
        'الطريق اللي مانتهيتوش</div>' +
      '<div class="alt-txt">«' + esc(info.text) + '»</div>' +
      '<button type="button" class="alt-btn" id="btn-alt-try">ارجع للقرار ده وجرّب التاني</button>';
    const b = box.querySelector('#btn-alt-try');
    if (b) b.addEventListener('click', () => rewindTo(info.idx));
  }

  function showEnding(node) {
    let ending = node;
    if (!ending || Engine.nodeId === '__death') ending = window.IMA.GENERIC_DEATH;
    if (!ending.ending) return;
    const story = Engine.story;
    const trophNow = getTrophies();
    const alreadyGot = !!(trophNow[story.id] && trophNow[story.id][Engine.nodeId]);
    unlockEnding(story.id, Engine.nodeId, ending.title);
    sc = Engine.score(ending);
    if (hardMode()) sc = sc * 2;
    const routeNo = recordRoute(story, Engine.nodeId, ending.title, sc);
    const minPossible = shortestDecisions(story);
    const decisionsMade = (Engine.history || []).length;
    if (minPossible && decisionsMade === minPossible) {
      const pp = LS.get('perfect_paths', {}) || {};
      if (!pp[story.id]) { pp[story.id] = 1; LS.set('perfect_paths', pp); }
    }
    const best = LS.get('best_scores', {});
    const prevBestScore = best[story.id] || 0;
    if (!best[story.id] || sc > best[story.id]) { best[story.id] = sc; LS.set('best_scores', best); }
    refreshStats(sc);
    announceNewBadges();
    let challengeMsg = '';
    if (Engine.challengeDate) {
      const weekly = Engine.challengeKind === 'weekly';
      const caseMode = Engine.challengeKind === 'case';
      const storeKey = weekly ? 'weekly_best' : caseMode ? 'case_best' : 'challenge_best';
      const field = weekly ? 'week' : 'date';
      const label = weekly ? 'تحدي الأسبوع' : caseMode ? 'قضية اليوم' : 'تحدي اليوم';
      const prev = LS.get(storeKey, null);
      const isNew = !prev || prev[field] !== Engine.challengeDate || sc > prev.score;
      if (isNew) {
        const rec = { score: sc, title: ending.title, storyId: story.id };
        rec[field] = Engine.challengeDate;
        LS.set(storeKey, rec);
      }
      if (weekly && addWeeklyMedal(Engine.challengeDate, { score: sc, title: ending.title, storyId: story.id })) {
        challengeMsg = '🏅 وسام أسبوع جديد: ' + sc + ' نقطة';
      } else {
        challengeMsg = isNew
          ? '🎯 رقم قياسي جديد في ' + label + ': ' + sc
          : '🎯 ' + label + ' — أفضل نتيجتك: ' + Math.max(sc, prev ? prev.score : 0);
      }
    }
    Engine.clearSave();
    paintRewind();
    $('ending-icon').textContent = ending.icon || '🏁';
    $('ending-badge').textContent =
      ending.type === 'win' ? '🏆 نهاية ناجحة' :
      ending.type === 'death' ? '💀 خسرت — نهاية مأساوية' : '🌫️ نهاية مفتوحة — القصة وقفت هنا، واللي بعدها ليك';
    $('ending-badge').classList.toggle('death', ending.type === 'death');
    paintDiscovery(story, ending, alreadyGot);
    paintAltRoute();
    $('ending-title').textContent = ending.title;
    $('ending-text').textContent = ending.text;
    const pathEl = $('ending-path');
    if (pathEl) {
      const hist = (Engine.history || []);
      const shown = hist.slice(-8);
      if (shown.length) {
        const snaps = Engine._snaps || [];
        const canRewind = !hardMode() && hist.length > 0 && snaps.length === hist.length;
        const base = hist.length - shown.length;
        const perfectPath = !!minPossible && hist.length === minPossible;
        pathEl.innerHTML = '<div class="path-head">🧭 قراراتك في الرحلة (' + hist.length + ')' +
          (perfectPath ? ' · ⚡ ده أقل عدد قرارات ممكن في القصة دي'
            : (minPossible ? ' · أقل عدد قرارات: ' + minPossible : '')) +
          (canRewind ? '<span class="path-tip">دوس على أي قرار ترجع له وتغيّر مصيره</span>' : '') + '</div>' +
          '<ol class="path-list">' + shown.map((h, k) => {
            const idx = base + k;
            const inner = '<span class="path-back" aria-hidden="true">↩</span><span class="path-txt">' + esc(h.text) +
              (h.roll === false ? ' <span class="path-roll" style="white-space:nowrap;display:inline-block">✖ ما نجحتش</span>' : '') + '</span>';
            return '<li>' + (canRewind && idx < snaps.length
              ? '<button type="button" class="path-row" data-rewind="' + idx + '" aria-label="ارجع للقرار ' + (idx + 1) + '">' + inner + '</button>'
              : '<span class="path-row flat">' + inner + '</span>') + '</li>';
          }).join('') + '</ol>';
        if (!pathEl._rewire) {
          pathEl._rewire = true;
          pathEl.addEventListener('click', ev => {
            const b = ev.target && ev.target.closest ? ev.target.closest('[data-rewind]') : null;
            if (!b) return;
            rewindTo(+b.getAttribute('data-rewind'));
          });
        }
        pathEl.hidden = false;
      } else { pathEl.innerHTML = ''; pathEl.hidden = true; }
    }
    const st = $('ending-stats');
    st.innerHTML = '';
    (story.stats || []).forEach(d => {
      const c = document.createElement('span');
      c.className = 'chip';
      c.textContent = d.icon + ' ' + d.name + ': ' + (Engine.stats[d.key] || 0);
      st.appendChild(c);
    });
    const endsEl = $('ending-ends');
    if (endsEl) {
      const got = getTrophies()[story.id] || {};
      const all = endingsOf(story);
      const foundN = all.filter(e => got[e.id]).length;
      if (all.length > 1) {
        endsEl.innerHTML = '<div class="ee-head">🏁 نهايات «' + esc(story.title) + '»: ' + foundN + ' من ' + all.length + '</div>' +
          '<div class="ee-grid">' + all.map(e => {
            if (got[e.id]) return '<span class="ee-item got">' + (e.icon || '🏁') + ' ' + esc(e.title) + '</span>';
            const hint = e.type === 'win' ? 'طريق حكيم' : e.type === 'death' ? 'طريق خطِر' : 'طريق متوازن';
            return '<span class="ee-item locked" data-icon="' + esc(e.icon || '🏁') + '" data-hint="' + hint + '">🔒 نهاية مجهولة <small>' + hint + '</small></span>';
          }).join('') + '</div>' +
          (foundN < all.length
            ? '<button class="ee-reveal" type="button">👀 وريني رموز النهايات المخفية</button>' +
              (function () {
                const near = nearestEnding(story, got);
                if (!near || !near.d) return '';
                return '<div class="ee-near">🧭 أقرب نهاية لسه ما وصلتهاش: على بُعد ' + decisionsWord(near.d) +
                  (near.fromTitle ? '، والفرع الأخير قبلها في مشهد «' + esc(near.fromTitle) + '»' : '') + '</div>';
              })() +
              '<div class="ee-note">فاضل ' + (all.length - foundN) + ' في القصة دي — جرّب قرارات مختلفة من أول مشهد.</div>'
            : '<div class="ee-note">🎉 جمعت كل نهايات القصة دي.</div>');
        const rv = endsEl.querySelector('.ee-reveal');
        if (rv) rv.addEventListener('click', function () {
          endsEl.querySelectorAll('.ee-item.locked').forEach(function (it) {
            it.classList.remove('locked');
            it.classList.add('hinted');
            it.innerHTML = (it.getAttribute('data-icon') || '🔒') + ' نهاية مجهولة <small>' + (it.getAttribute('data-hint') || '') + '</small>';
          });
          rv.hidden = true;
        });
        endsEl.hidden = false;
      } else { endsEl.hidden = true; endsEl.innerHTML = ''; }
    }
    const chBtn = $('btn-ending-challenge');
    if (chBtn) chBtn.hidden = !Engine.challengeDate;
    $('ending-score').innerHTML = 'نقاطك في المغامرة: <span class="score-num">' + sc + '</span>' +
      (hardMode() ? '<div class="challenge-line">وضع التحدي: ضعف النتيجة، من غير رجوع ولا تلميح</div>' : '') +
      (challengeMsg ? '<div class="challenge-line">' + challengeMsg + '</div>' : '');
    paintCompare(story, sc, prevBestScore);
    if (ending.type === 'win') Sound.win(); else if (ending.type === 'death') Sound.lose(); else Sound.good();
    show('screen-ending');
  }

  /* ====== المشاركة ====== */
  let sc = 0;
  function encodeStory(story) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(story))));
  }
  function decodeStory(s) {
    try { return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; }
  }

  function shareTextForEnding() {
    const story = Engine.story;
    const daily = Engine.challengeDate
      ? (Engine.challengeKind === 'weekly' ? ' (تحدي الأسبوع 📅)' : Engine.challengeKind === 'case' ? ' (قضية اليوم 🔍)' : ' (تحدي اليوم 🎯)')
      : '';
    const endTitle = $('ending-title').textContent;
    const line = endTitle.indexOf(story.title) > -1 ? endTitle : endTitle + ' · ' + story.title;
    return 'وصلت ' + sc + ' نقطة في «اختار مغامرتك»' + daily + ' — إنت تقدر تعمل أحسن؟\n' +
      line + '\n' +
      location.origin + location.pathname;
  }

  /* ====== ربط الأزرار ====== */
  function bind() {
    $('btn-quick').addEventListener('click', () => {
      const s = $('btn-quick')._story;
      if (s) { Sound.click(); openStory(s, null, null); }
    });
    $('btn-continue').addEventListener('click', () => {
      const save = Engine.hasSave();
      const go = () => {
        if (Engine.resume()) {
          $('game-story-name').textContent = Engine.story.title;
          show('screen-game');
          renderNode(true);
        } else { toast('لم يعد هناك تقدّم محفوظ'); renderHome(); }
      };
      if (save && !save.customId) {
        const meta = window.BUILTIN_STORIES.find(x => x.id === save.storyId);
        if (meta) {
          const btn = $('btn-continue');
          btn.disabled = true;
          loadStory(meta).then(() => { btn.disabled = false; go(); })
            .catch(() => { btn.disabled = false; toast('⚠ مش قادر أحمّل القصة — جرّب تاني', 4000); });
          return;
        }
      }
      go();
    });
    $('btn-game-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-editor-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-detail-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    document.querySelectorAll('#home-nav .home-nav-chip').forEach(b => {
      b.addEventListener('click', () => {
        Sound.click();
        const target = $(b.dataset.goto);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    const evBtn = $('btn-evidence');
    if (evBtn) {
      evBtn.addEventListener('click', () => { Sound.click(); renderEvidencePanel(); $('evidence-modal').hidden = false; });
      $('btn-evidence-close').addEventListener('click', () => { $('evidence-modal').hidden = true; });
      $('evidence-modal').addEventListener('click', e => { if (e.target.id === 'evidence-modal') $('evidence-modal').hidden = true; });
    }
    const tipClose = $('btn-tip-close');
    if (tipClose) tipClose.addEventListener('click', () => { Sound.click(); $('first-tip').hidden = true; });
    $('btn-how-to').addEventListener('click', () => { Sound.click(); show('screen-help'); });
    const twBtn = $('btn-typewriter');
    function paintTw() { if (twBtn) twBtn.textContent = '⌨️ الكتابة التدريجية: ' + (LS.get('typewriter', true) ? 'تشغيل' : 'إيقاف'); }
    if (twBtn) {
      paintTw();
      twBtn.addEventListener('click', () => { LS.set('typewriter', !LS.get('typewriter', true)); paintTw(); toast(LS.get('typewriter', true) ? 'الكتابة التدريجية اتشغلت' : 'النص هيظهر كامل على طول'); });
    }
    const bkBtn = $('btn-backup');
    if (bkBtn) {
      bkBtn.addEventListener('click', () => { Sound.click(); openBackup(); });
      $('btn-backup-close').addEventListener('click', () => { $('backup-modal').hidden = true; });
      $('backup-modal').addEventListener('click', e => { if (e.target.id === 'backup-modal') $('backup-modal').hidden = true; });
      $('btn-backup-copy').addEventListener('click', () => {
        const out = $('backup-out');
        const done = () => toast('📋 الكود اتنسخ — احفظه في مكان آمن', 3000);
        const fail = () => { out.select(); out.setSelectionRange(0, out.value.length); toast('حدّد الكود وانسخه بإيدك', 3500); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(out.value).then(done).catch(fail);
        } else { try { out.select(); document.execCommand('copy'); done(); } catch (e) { fail(); } }
      });
      $('btn-backup-restore').addEventListener('click', () => {
        const msg = $('backup-msg');
        const res = restoreFromCode($('backup-in').value);
        msg.hidden = false;
        if (res.indexOf('ok:') === 0) {
          const n = parseInt(res.slice(3), 10) || 0;
          msg.className = 'muted ok';
          msg.textContent = n > 0 ? '✅ اتضافت ' + n + ' نهاية جديدة لتقدّمك' : '✅ التقدّم موجود عندك بالفعل — محدش ضاع';
          $('backup-out').value = backupCode();
          $('backup-summary').textContent = backupSummary();
        } else {
          msg.className = 'muted bad';
          msg.textContent = '⚠ ' + res;
        }
      });
    }
    $('btn-about').addEventListener('click', () => { Sound.click(); show('screen-about'); });
    const navArc = $('nav-archive');
    if (navArc) navArc.addEventListener('click', () => { Sound.click(); openArchive(); });
    const arcHome = $('btn-archive-home');
    if (arcHome) arcHome.addEventListener('click', () => { renderHome(); show('screen-home'); });
    const arcBack = $('btn-archive-back');
    if (arcBack) arcBack.addEventListener('click', () => { renderHome(); show('screen-home'); });
    const arcSearch = $('archive-search');
    if (arcSearch) arcSearch.addEventListener('input', () => { archiveQuery = arcSearch.value; renderArchive(); });
    $('btn-about-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-about-play').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-help-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-help-play').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-detail-back').addEventListener('click', () => { renderHome(); show('screen-home'); });
    $('btn-restart-story').addEventListener('click', () => {
      if (confirm('تبدأ القصة من الأول؟ سيُحذف تقدّمك الحالي فيها.')) startStory(Engine.story, Engine.customStoryId);
    });
    $('btn-sound').addEventListener('click', () => {
      Sound.enabled = !Sound.enabled;
      LS.set('sound', Sound.enabled);
      $('btn-sound').textContent = Sound.enabled ? '🔊' : '🔇';
      if (!Sound.enabled) Sound.ambientStop();
      else if (Sound.ambient) Sound.ambientStart();
    });
    $('btn-sound').textContent = Sound.enabled ? '🔊' : '🔇';
    $('btn-ending-replay').addEventListener('click', () => {
      if (Engine.challengeDate) { startChallenge(Engine.story, Engine.challengeKind, Engine.challengeDate); return; }
      startStory(Engine.story, Engine.customStoryId);
    });
    $('btn-ending-home').addEventListener('click', () => { renderHome(); show('screen-home'); });
    const ambBtn = $('btn-ambient');
    function paintAmbient() {
      if (!ambBtn) return;
      ambBtn.textContent = Sound.ambient ? '🎵' : '🔇';
      ambBtn.classList.toggle('on', !!Sound.ambient);
      ambBtn.setAttribute('aria-pressed', Sound.ambient ? 'true' : 'false');
      ambBtn.title = Sound.ambient ? 'إيقاف الصوت المحيطي' : 'تشغيل صوت محيطي هادئ';
    }
    if (ambBtn) {
      paintAmbient();
      ambBtn.addEventListener('click', () => { Sound.toggleAmbient(); paintAmbient(); toast(Sound.ambient ? '🎵 صوت محيطي هادئ' : 'إيقاف الصوت المحيطي'); });
    }

    function endingShareData() {
      const story = Engine.story;
      const found = (getTrophies()[story.id] ? Object.keys(getTrophies()[story.id]).length : 0);
      let total = 0;
      Object.keys(story.nodes).forEach(nid => { if (story.nodes[nid].ending) total++; });
      const endingNode = (Engine.nodeId !== '__death' && story.nodes[Engine.nodeId]) || window.IMA.GENERIC_DEATH;
      return {
        storyTitle: story.title, storyId: story.id,
        endingTitle: String(endingNode.title || ''),
        endingText: String(endingNode.text || '').replace(/\s+/g, ' ').slice(0, 260),
        type: endingNode.type || 'open',
        typeLabel: endingNode.type === 'win' ? 'كسبت — نهاية ناجحة' : endingNode.type === 'death' ? 'خسرت — نهاية مأساوية' : 'نهاية مفتوحة — القصة وقفت هنا، واللي بعدها ليك',
        score: sc,
        stats: (story.stats || []).map(d => ({ name: d.name, value: Engine.stats[d.key] || 0 })),
        found: found, total: total,
        endingIndex: (function () {
          // R89: الترتيب من مشاهد القصة نفسها (story.endings ممكن تكون نسخة مختلفة الترتيب)
          const list = (story && story.nodes)
            ? Object.keys(story.nodes).filter(k => story.nodes[k].ending).map(k => ({ id: k, title: story.nodes[k].title }))
            : endingsOf(story);
          let i = list.map(e => e.id).indexOf(endingNode.id);
          if (i < 0 && endingNode.title) {
            const t = String(endingNode.title).replace(/\s+/g, ' ').trim();
            i = list.map(e => String(e.title || '').replace(/\s+/g, ' ').trim()).indexOf(t);
          }
          return i >= 0 ? i + 1 : 0;
        })(),
        attempts: ((getStats().played || {})[story.id] || 1),
        url: location.host + location.pathname,
        shareText: shareTextForEnding()
      };
    }

    async function makeEndingImage(btn, format) {
      if (!btn || btn.disabled) return;
      btn.disabled = true;
      try {
        const res = await window.IMAShare.shareOrDownload(endingShareData(), format);
        if (res === 'downloaded') toast(format === 'story' ? '📱 نزلت صورة 9:16 — جاهزة للستوري' : '🖼 نزلت صورة النتيجة — شاركها أين تريد');
        else if (res === 'shared') toast('📤 تم');
      } catch (e) { toast('تعذّر إنشاء الصورة'); }
      btn.disabled = false;
    }

    $('btn-ending-image').addEventListener('click', () => makeEndingImage($('btn-ending-image'), 'square'));
    if ($('btn-ending-share-ico')) $('btn-ending-share-ico').addEventListener('click', () => $('btn-ending-image').click());
    if ($('btn-ending-story')) $('btn-ending-story').addEventListener('click', () => makeEndingImage($('btn-ending-story'), 'story'));

    /* R129: المشاركة ما تسكتش — لو اتلغت أو فشلت بننسخ النص ونقول للاعب */
    function copyTextThenTell(txt, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => toast(msg)).catch(() => toast(txt, 6000));
      } else toast(txt, 6000);
    }
    function shareTextSafely(txt) {
      if (!navigator.share) { copyTextThenTell(txt, '📋 النص اتنسخ — ابعته لأصحابك'); return; }
      navigator.share({ text: txt }).catch(err => {
        if (err && err.name === 'AbortError') copyTextThenTell(txt, 'المشاركة اتلغت — النص اتنسخ');
        else copyTextThenTell(txt, 'مش قادر أفتح المشاركة — النص اتنسخ');
      });
    }
    $('btn-ending-challenge').addEventListener('click', () => {
      const kind = Engine.challengeKind === 'weekly' ? 'تحدي الأسبوع' : 'تحدي اليوم';
      shareTextSafely('أنا جبت ' + sc + ' نقطة في ' + kind + ' على «اختار مغامرتك» 🎯\n' +
        'نفس القصة ونفس الحظ للجميع… تقدر تكسب أكتر؟\n' + location.origin + location.pathname);
    });
    $('btn-ending-share').addEventListener('click', () => shareTextSafely(shareTextForEnding()));
    $('btn-open-editor').addEventListener('click', () => {
      ensureEditor().then(() => { window.IMAEditor.open(); show('screen-editor'); })
        .catch(() => toast('⚠ مش قادر أحمّل المحرر — اتأكد من الإنترنت وجرّب تاني', 4000));
    });
    $('btn-editor-help').addEventListener('click', () => { $('help-modal').hidden = false; });
    $('btn-help-close').addEventListener('click', () => { $('help-modal').hidden = true; });
    $('help-modal').addEventListener('click', e => { if (e.target.id === 'help-modal') $('help-modal').hidden = true; });
    $('btn-import-story').addEventListener('click', () => $('import-file').click());
    $('import-file').addEventListener('change', e => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const story = JSON.parse(r.result);
          if (!window.IMAEditor) { toast('⚠ المحرر لسه بيتحمّل — جرّب تاني بعد لحظة', 3000); return; }
          const err = window.IMAEditor.validate(story);
          if (err) { toast('⚠ ' + err, 4000); return; }
          story.id = 'custom-' + Date.now();
          const mine = LS.get('my_stories', []);
          mine.push(story); LS.set('my_stories', mine);
          renderHome(); toast('استُوردت «' + story.title + '» 🎉');
        } catch (err) { toast('ملف غير صالح'); }
      };
      r.readAsText(f);
      e.target.value = '';
    });
    $('btn-reset-progress').addEventListener('click', () => {
      if (!confirm('يمسح هذا كل التقدّم والنهايات المكتشفة وقصصك المكتوبة. متأكد؟')) return;
      Object.keys(localStorage).filter(k => k.startsWith('ima_')).forEach(k => localStorage.removeItem(k));
      renderHome(); toast('تم المسح');
    });

    // لوحة المفاتيح: الأرقام 1-9 تختار الاختيارات
    document.addEventListener('keydown', e => {
      if (!$('screen-game').classList.contains('active')) return;
      const n = parseInt(e.key, 10);
      if (!n || n < 1 || n > 9) return;
      const choices = document.querySelectorAll('#choice-list .choice:not(.locked)');
      if (choices[n - 1]) { e.preventDefault(); choices[n - 1].click(); }
    });

    // تثبيت PWA
    let deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredPrompt = e;
      $('btn-install').hidden = false;
    });
    $('btn-install').addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      $('btn-install').hidden = true;
    });
  }

  /* ====== الإقلاع ====== */
  /* ====== R132: استقبال اللي جاي من شيت المشاركة (Android share_target) ====== */
  function openStoryById(id) {
    const meta = (window.BUILTIN_STORIES || []).find(x => x.id === id);
    if (!meta) return false;
    loadStory(meta)
      .then(() => { toast('\u{1F4E8} فتحنا القصة المشتركة: «' + meta.title + '»'); openStory(meta, null, null); })
      .catch(() => toast('\u26A0 مش قادر أحمّل القصة المشتركة \u2014 جرّب تاني', 4000));
    return true;
  }

  /* نص عادي وصل من بره \u2192 قصة جديدة تبدأ بالنص ده، والمحرر يفتح عليها */
  function seedFromSharedText(txt) {
    const clean = String(txt || '').replace(/\r/g, '').trim();
    if (!clean) return null;
    const firstLine = clean.split('\n').map(l => l.trim()).filter(Boolean)[0] || 'قصة من مشاركة';
    return {
      id: 'custom-' + Date.now(),
      title: firstLine.replace(/\s+/g, ' ').slice(0, 60),
      desc: clean.replace(/\s+/g, ' ').slice(0, 120),
      cover: { emoji: '\u{1F4E8}', grad: ['#3a2f4a', '#12090a'] },
      difficulty: 'متوسطة',
      minutes: 10,
      stats: [{ key: 'hp', name: 'الصحة', icon: '\u2764\uFE0F', max: 100, start: 100, color: '#e05555' }],
      start: 'n1',
      nodes: {
        n1: { title: 'البداية', icon: '\u{1F4E8}', text: clean.slice(0, 900), choices: [{ t: 'كمّل القصة', to: 'n2' }] },
        n2: { title: 'النهاية', icon: '\u{1F3C1}', ending: true, type: 'neutral', text: 'هنا تكمّل أنت: عدّل المشاهد والاختيارات، وبعدين احفظ قصتك.' }
      }
    };
  }

  function handleIncomingShare() {
    const q = new URLSearchParams(location.search || '');
    const id = q.get('story') || '';
    const t = q.get('title') || '';
    const x = q.get('text') || '';
    const u = q.get('url') || '';
    if (!id && !t && !x && !u) return false;
    let blob = [u, x, t].filter(Boolean).join('\n');
    try { blob = decodeURIComponent(blob); } catch (e) {}
    const clean = () => history.replaceState(null, '', location.pathname);
    if (id && openStoryById(id)) { clean(); return true; }
    const idInText = blob.match(/[?&]story=([A-Za-z0-9_\-]+)/);
    if (idInText && openStoryById(idInText[1])) { clean(); return true; }
    const custom = blob.match(/#s=([A-Za-z0-9+/=%]+)/);
    if (custom) {
      const story = decodeStory(decodeURIComponent(custom[1]));
      if (story && story.nodes && story.start) {
        clean();
        toast('\u{1F4E8} وصلتك قصة مشتركة: «' + story.title + '»');
        startStory(story, null);
        return true;
      }
    }
    const urls = blob.match(/https?:\/\/[^\s"'<>]+/g) || [];
    const ours = urls.filter(l => l.indexOf(location.host) > -1);
    const others = urls.filter(l => ours.indexOf(l) === -1);
    if (ours.length && !others.length) { clean(); return false; }
    const seed = seedFromSharedText(blob);
    if (seed) {
      clean();
      ensureEditor().then(() => {
        window.IMAEditor.open(seed);
        show('screen-editor');
        toast('\u{1F4E8} بدأنا قصة جديدة من اللي وصلّك', 4000);
      }).catch(() => toast('\u26A0 المحرر لسه بيتحمّل \u2014 جرّب تاني بعد لحظة', 3000));
      return true;
    }
    return false;
  }

  function boot() {
    syncOgDesc();
    bind();
    if (handleIncomingShare()) return;
    // قصة واردة برابط مشاركة؟
    const hash = location.hash || '';
    if (hash.startsWith('#s=')) {
      const story = decodeStory(hash.slice(3));
      if (story && story.nodes && story.start) {
        history.replaceState(null, '', location.pathname);
        toast('📨 وصلتك قصة مشتركة: «' + story.title + '»');
        startStory(story, null);
        return;
      }
    }
    startNumberFormat();
    renderHome();
    show('screen-home');
    prefetchStories();
    warmEditor();
  }

  /* ====== تحديث التطبيق: نعرض بانر بدل ما نستبدل النسخة تحت إيد المستخدم ====== */
  if ('serviceWorker' in navigator) {
    let updateReady = false;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        const offer = worker => {
          const banner = $('update-banner');
          if (!banner || !worker) return;
          updateReady = true;
          banner.hidden = false;
          document.body.classList.add('update-open');
          document.documentElement.style.setProperty('--ub-h', banner.offsetHeight + 'px');
          /* R127: لو التحديث ما اشتغلش، البانر ما يفضلش زرار بيكدب — نقول الحقيقة ونعرض «إعادة التحميل» */
          const hardReload = () => {
            const go = () => location.reload();
            try {
              caches.keys()
                .then(ks => Promise.all(ks.filter(k => k.indexOf('ima-') === 0).map(k => caches.delete(k))))
                .then(() => navigator.serviceWorker.getRegistrations())
                .then(rs => Promise.all(rs.map(r => r.unregister())))
                .then(go).catch(go);
            } catch (e) { go(); }
          };
          $('btn-update').onclick = () => {
            if (banner.dataset.stale === '1') { hardReload(); return; }
            /* البانر يختفي فورًا مع الدوسة، مش يستنى الريلود */
            banner.hidden = true;
            document.body.classList.remove('update-open');
            document.documentElement.style.setProperty('--ub-h', '0px');
            try { worker.postMessage('skip-waiting'); } catch (e) {}
            setTimeout(() => {
              if (!updateReady) return; /* الصفحة عملت ريلود خلاص أو التحديث خلص */
              const msg = document.getElementById('ub-msg');
              if (msg) msg.textContent = 'الإصدار الجديد نزل — اقفل الصفحة وافتحها تاني';
              const ub = document.getElementById('btn-update');
              if (ub) ub.textContent = 'إعادة التحميل';
              banner.dataset.stale = '1';
              banner.hidden = false;
              document.body.classList.add('update-open');
              document.documentElement.style.setProperty('--ub-h', banner.offsetHeight + 'px');
            }, 6000);
          };
        };
        if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) offer(nw);
          });
        });
        // فحص التحديثات عند الرجوع للتطبيق، وكمان كل 20 دقيقة لو التاب فاتح
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
        setInterval(() => { reg.update().catch(() => {}); }, 20 * 60 * 1000);
      }).catch(() => {});
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (updateReady) location.reload();
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var vl = document.getElementById('app-ver-line');
    if (vl) vl.textContent = 'اتعمل بمحبّة للقصص العربية · الإصدار ' + APP_VER;
  });
  document.addEventListener('DOMContentLoaded', boot);

  window.IMA.encodeStory = encodeStory;
  window.IMA.startStory = startStory;
  window.IMA.loadStory = loadStory;
  window.IMA.storyLoaded = storyLoaded;
  window.IMA.renderHome = renderHome;
  window.IMA.openArchive = openArchive;
  window.IMA.caseDailyClues = caseDailyClues;
})();
