/* محرك القصص التفاعلية — النواة */
(function () {
  'use strict';

  const LS = {
    get(k, d) {
      try {
        const v = localStorage.getItem('ima_' + k);
        if (v === null) return d;
        const p = JSON.parse(v);
        if (d === null || d === undefined) return p;
        if (Array.isArray(d)) return Array.isArray(p) ? p : d;
        if (typeof d === 'object') return (p !== null && typeof p === 'object' && !Array.isArray(p)) ? p : d;
        if (typeof d === 'number') return (typeof p === 'number' && isFinite(p)) ? p : d;
        if (typeof d === 'boolean') return typeof p === 'boolean' ? p : d;
        if (typeof d === 'string') return typeof p === 'string' ? p : d;
        return p;
      } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem('ima_' + k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem('ima_' + k); } catch (e) {} }
  };

  /* ====== ألوان آمنة للقصص المستوردة (قائمة سماح صارمة) ======
     قيم grad/color من ملفات قصص مستوردة بتتحط جوه style attributes،
     فمينفعش تتساب خام: بنقبل hex وrgb()/rgba() وhsl()/hsla() الرقمية
     وأسماء ألوان CSS من قائمة ثابتة بس، وبنرفض أي حاجة فيها url( أو
     expression أو ; أو {} أو اقتباسات أو var( إلخ. */
  const NAMED_COLORS = new Set(('black silver gray grey white maroon red purple fuchsia green lime olive yellow navy blue teal aqua orange pink brown gold beige ivory coral crimson indigo khaki lavender magenta salmon tan turquoise violet skyblue steelblue seagreen darkred darkblue darkgreen darkorange darkviolet lightblue lightgreen lightpink lightgray lightgrey hotpink deeppink royalblue forestgreen firebrick goldenrod chocolate tomato orchid plum slateblue slategray slategrey dimgray dimgrey saddlebrown peru sandybrown burlywood wheat snow azure mintcream honeydew seashell oldlace linen floralwhite ghostwhite whitesmoke gainsboro lightsteelblue powderblue palegreen paleturquoise palevioletred mediumblue mediumpurple mediumseagreen springgreen lawngreen chartreuse limegreen yellowgreen olive drab darkkhaki darkolivegreen darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkmagenta darkcyan darkgoldenrod darksalmon darkorchid darkviolet darkgray darkgrey mediumvioletred mediumorchid mediumslateblue mediumspringgreen mediumturquoise mediumaquamarine lightsalmon lightcoral lightcyan lightgoldenrodyellow lightseagreen lightskyblue lightslategray lightslategrey lightyellow navajowhite papayawhip peachpuff mistyrose lemonchiffon cornsilk blanchedalmond bisque antiquewhite aliceblue lavenderblush thistle plum orchid violet magenta fuchsia transparent').split(/\s+/));
  function isSafeColor(v) {
    if (typeof v !== 'string') return false;
    const s = v.trim().toLowerCase();
    if (!s || s.length > 40) return false;
    if (/url\s*\(|expression|;|{|}|<|>|"|\\|!|var\s*\(|attr\s*\(|calc\s*\(|:/.test(s)) return false;
    if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(s)) return true;
    if (/^rgba?\(\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*(,\s*(0|1|0?\.\d+)\s*)?\)$/.test(s)) return true;
    if (/^hsla?\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*(,\s*(0|1|0?\.\d+)\s*)?\)$/.test(s)) return true;
    return NAMED_COLORS.has(s);
  }
  function safeColor(v, fallback) { return isSafeColor(v) ? String(v).trim() : (fallback || '#888888'); }
  function safeGrad(grad) {
    const g = Array.isArray(grad) ? grad : [];
    return [safeColor(g[0], '#2a3a4a'), safeColor(g[1], '#0d1420')];
  }

  /* ====== الصوت (WebAudio بدون ملفات) ====== */
  const Sound = {
    enabled: LS.get('sound', true),
    ctx: null,
    ensure() {
      if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    },
    tone(freq, dur, type, gainV, when) {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime + (when || 0);
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gainV || 0.08, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.ctx.destination);
      o.start(t); o.stop(t + dur + 0.05);
    },
    click() { this.ensure(); this.tone(660, 0.08, 'triangle', 0.05); },
    good() { this.ensure(); this.tone(523, 0.12, 'sine', 0.06); this.tone(784, 0.18, 'sine', 0.06, 0.09); },
    bad() { this.ensure(); this.tone(220, 0.2, 'sawtooth', 0.05); this.tone(160, 0.25, 'sawtooth', 0.05, 0.12); },
    page() { this.ensure(); this.tone(440, 0.06, 'triangle', 0.04); this.tone(550, 0.08, 'triangle', 0.04, 0.05); },
    dice() { this.ensure(); for (let i = 0; i < 5; i++) this.tone(300 + Math.random() * 500, 0.05, 'square', 0.03, i * 0.07); },
    win() { this.ensure(); [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.22, 'sine', 0.07, i * 0.12)); },
    lose() { this.ensure(); [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0.28, 'sine', 0.06, i * 0.16)); },

    /* ====== صوت محيطي هادئ (يشتغل بالإيماءة فقط) ====== */
    ambient: LS.get('ambient', false),
    _amb: null,
    toggleAmbient() {
      this.ambient = !this.ambient;
      LS.set('ambient', this.ambient);
      if (this.ambient) this.ambientStart(); else this.ambientStop();
      return this.ambient;
    },
    ambientStart() {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx || this._amb) return;
      const ctx = this.ctx;
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      const oscs = [110, 164.81, 220].map((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sine';
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.12 : 0.28;
        o.connect(g); g.connect(master); o.start();
        return o;
      });
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.012;
      lfo.connect(lfoGain); lfoGain.connect(master.gain); lfo.start();
      master.gain.setTargetAtTime(0.032, ctx.currentTime, 1.4);
      this._amb = { master, oscs, lfo };
    },
    ambientStop() {
      const a = this._amb;
      this._amb = null;
      if (!a || !this.ctx) return;
      try {
        a.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.4);
        setTimeout(() => {
          a.oscs.forEach(o => { try { o.stop(); } catch (e) {} });
          try { a.lfo.stop(); } catch (e) {}
        }, 900);
      } catch (e) {}
    }
  };

  /* ====== حالة اللعب ====== */
  const Engine = {
    story: null,        // كائن القصة الحالية
    nodeId: null,
    stats: {},          // قيم النقاط الحالية
    flags: {},          // أعلام الشرط
    visited: 0,
    startedAt: 0,
    customStoryId: null, // عند لعب قصة مستخدم
    seed: null,          // بذرة عشوائية ثابتة (تحدي اليوم)
    _seedState: 0,

    progressKey() { return 'save_' + (this.customStoryId ? 'custom_' + this.customStoryId : this.story.id); },

    /* مولّد أرقام عشوائية قابل للتثبيت بالبذرة */
    rand() {
      if (this.seed === null || this.seed === undefined) return Math.random();
      this._seedState = (this._seedState * 1664525 + 1013904223) >>> 0;
      return this._seedState / 4294967296;
    },

    start(story, customId) {
      this._seedState = (this.seed >>> 0) || 1;
      this.story = story;
      this.customStoryId = customId || null;
      this.nodeId = story.start;
      this.stats = {};
      (story.stats || []).forEach(s => { this.stats[s.key] = s.start; });
      this.flags = {};
      this.history = [];
      this.visited = 0;
      this.startedAt = Date.now();
      this.save();
    },

    save() {
      if (!this.story) return;
      LS.set(this.progressKey(), {
        nodeId: this.nodeId, stats: this.stats, flags: this.flags,
        history: this.history || [],
        visited: this.visited, startedAt: this.startedAt,
        storyTitle: this.story.title, storyId: this.story.id,
        customId: this.customStoryId
      });
      LS.set('last_save', this.progressKey());
    },

    hasSave() {
      const k = LS.get('last_save', null);
      if (typeof k !== 'string' || !k) return null;
      const s = LS.get(k, null);
      return (s !== null && typeof s === 'object' && !Array.isArray(s)) ? s : null;
    },

    resume() {
      const k = LS.get('last_save', null);
      if (typeof k !== 'string' || !k) return false;
      const s = LS.get(k, null);
      if (!s || typeof s !== 'object' || Array.isArray(s)) return false;
      let story = null;
      if (s.customId) {
        const mine = LS.get('my_stories', []);
        story = (Array.isArray(mine) ? mine : []).find(x => x && typeof x === 'object' && x.id === s.customId);
      } else {
        story = (window.BUILTIN_STORIES || []).find(x => x.id === s.storyId);
      }
      if (!story || !story.nodes || typeof s.nodeId !== 'string' || !story.nodes[s.nodeId]) return false;
      this.story = story;
      this.customStoryId = s.customId || null;
      this.nodeId = s.nodeId;
      this.stats = {};
      (story.stats || []).forEach(d => {
        const v = Number(s.stats && typeof s.stats === 'object' ? s.stats[d.key] : NaN);
        this.stats[d.key] = isFinite(v) ? Math.max(0, Math.min(d.max, v)) : d.start;
      });
      this.flags = (s.flags && typeof s.flags === 'object' && !Array.isArray(s.flags)) ? s.flags : {};
      this.history = Array.isArray(s.history) ? s.history.filter(h => h && typeof h === 'object') : [];
      const vis = Math.floor(Number(s.visited));
      this.visited = isFinite(vis) && vis > 0 ? vis : 0;
      const st = Number(s.startedAt);
      this.startedAt = isFinite(st) && st > 0 ? st : Date.now();
      return true;
    },

    clearSave() { if (this.story) LS.del(this.progressKey()); LS.del('last_save'); },

    node() { return this.story.nodes[this.nodeId]; },

    statDef(key) { return (this.story.stats || []).find(s => s.key === key); },

    /* تطبيق تأثيرات اختيار، يعيد قائمة رسائل التغيير */
    applyFx(fx) {
      const out = [];
      if (!fx) return out;
      Object.keys(fx).forEach(k => {
        if (k.startsWith('flag:')) { this.flags[k.slice(5)] = fx[k]; out.push({ type: 'info', text: fx[k] ? 'حدث شيء مهم…' : 'تغيّر شيء ما…' }); return; }
        const def = this.statDef(k);
        const delta = fx[k];
        if (!def) return;
        const before = this.stats[k] || 0;
        let after = Math.max(0, Math.min(def.max, before + delta));
        this.stats[k] = after;
        const real = after - before;
        if (real !== 0) out.push({ type: real > 0 ? 'up' : 'down', text: (real > 0 ? '+' : '') + real + ' ' + def.name });
      });
      return out;
    },

    reqMet(req) {
      if (!req) return true;
      return Object.keys(req).every(k => {
        if (k.startsWith('flag:')) return !!this.flags[k.slice(5)];
        return (this.stats[k] || 0) >= req[k];
      });
    },

    reqText(req) {
      if (!req) return '';
      return Object.keys(req).map(k => {
        if (k.startsWith('flag:')) return 'يتطلب حدثًا سابقًا';
        const def = this.statDef(k);
        return 'يتطلب ' + (def ? def.name : k) + ' ' + req[k];
      }).join(' · ');
    },

    /* اختيار: يعيد {to, fxMsgs, roll} */
    choose(idx) {
      const node = this.node();
      const c = (node.choices || [])[idx];
      if (!c || !this.reqMet(c.req)) return null;
      let to = c.to, roll = null;
      if (typeof c.chance === 'number' && c.chance < 1) {
        const r = this.rand();
        const ok = r < c.chance;
        roll = { ok, value: Math.round(r * 100), need: Math.round(c.chance * 100) };
        if (!ok) {
          const failMsgs = this.applyFx(c.failFx || null);
          to = c.failTo || c.to;
          this.history = this.history || [];
          this.history.push({ node: node.title || '', text: c.t, roll: false });
          this.visited++;
          this.nodeId = to;
          this.checkDeath();
          this.save();
          return { to, fxMsgs: failMsgs, roll, failed: true };
        }
      }
      const fxMsgs = this.applyFx(c.fx);
      this.history = this.history || [];
      this.history.push({ node: node.title || '', text: c.t, roll: roll ? roll.ok : null });
      this.visited++;
      this.nodeId = to;
      this.checkDeath();
      this.save();
      return { to, fxMsgs, roll, failed: false };
    },

    /* لو الصحة وصلت صفر ونحن غير موجودين في نهاية: نهاية هزيمة تلقائية */
    checkDeath() {
      const hpDef = (this.story.stats || []).find(s => s.key === 'hp');
      if (hpDef && (this.stats.hp || 0) <= 0 && !this.node().ending) {
        this.nodeId = this.story.deathNode || '__death';
      }
    },

    progress() {
      const total = Object.keys(this.story.nodes).length;
      return Math.min(1, this.visited / Math.max(4, Math.round(total * 0.45)));
    },

    score(endingNode) {
      let s = (endingNode.score || 50) + this.visited * 2;
      (this.story.stats || []).forEach(d => { s += Math.round(((this.stats[d.key] || 0) / d.max) * 20); });
      if (endingNode.type === 'win') s += 40;
      return s;
    }
  };

  /* نهاية الهزيمة العامة عند نفاد الصحة */
  const GENERIC_DEATH = {
    ending: true, type: 'death', icon: '💀',
    title: 'سقطت في منتصف الطريق',
    text: 'خارت قواك وانطفأت شعلة المغامرة قبل أن تبلغ نهايتها.\nربما في محاولة أخرى تختار طريقًا أرحم بجسدك.',
    score: 10
  };

  window.IMA = { Engine, Sound, LS, GENERIC_DEATH, isSafeColor, safeColor, safeGrad };
})();
