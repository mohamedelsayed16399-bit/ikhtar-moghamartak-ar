/* محرر القصص */
(function () {
  'use strict';
  const { LS, Sound } = window.IMA;
  const toast = m => window.IMA.toast(m, 3500);

  let story = null;       // القصة قيد التحرير
  let editing = null;     // معرّف المشهد المفتوح

  const EMOJIS = ['🌅','🏜️','🌊','🔥','⚔️','🛡️','👑','🐍','🕳️','📜','💀','🌫️','🚪','🗝️','💰','🧭','🌙','⭐','🎭','🏺','🦅','🐎','🏰','🌲','🌵','🕯️','📦','🎲','❄️','⛈️'];
  const PRESET_STATS = [
    { key: 'hp', name: 'الصحة', icon: '❤️', color: '#e05555' },
    { key: 'gold', name: 'الذهب', icon: '🪙', color: '#e8b34b' },
    { key: 'courage', name: 'الشجاعة', icon: '⚔️', color: '#a97fd8' },
    { key: 'wisdom', name: 'الحكمة', icon: '📜', color: '#5aa9e6' },
    { key: 'honor', name: 'الشرف', icon: '🛡️', color: '#59c98a' }
  ];

  function blankStory() {
    return {
      id: 'custom-' + Date.now(),
      title: 'قصة بلا عنوان',
      desc: 'وصف قصير يشوّق القارئ.',
      cover: { emoji: '📜', grad: ['#4a3a2a', '#18100a'] },
      difficulty: 'متوسطة',
      minutes: 10,
      stats: [ { key: 'hp', name: 'الصحة', icon: '❤️', max: 100, start: 100, color: '#e05555' } ],
      start: 'n1',
      nodes: {
        n1: { title: 'البداية', icon: '🌅', text: 'هنا يبدأ كل شيء…', choices: [] }
      }
    };
  }

  /* قالب جاهز: ٣ مشاهد + ٣ نهايات + شرط واحد — يلعب فورًا من غير كتابة */
  function templateStory() {
    return {
      id: 'custom-' + Date.now(),
      title: 'قصتي الأولى',
      desc: 'قالب جاهز: ثلاثة مشاهد وثلاث نهايات وشرط واحد. غيّر النصوص كما تشاء، واضغط «تجربة اللعب».',
      cover: { emoji: '🗝️', grad: ['#3a2a4a', '#120a1a'] },
      difficulty: 'سهلة',
      minutes: 5,
      stats: [
        { key: 'hp', name: 'الصحة', icon: '❤️', max: 100, start: 100, color: '#e05555' },
        { key: 'courage', name: 'الشجاعة', icon: '⚔️', max: 100, start: 30, color: '#a97fd8' }
      ],
      start: 'n1',
      nodes: {
        n1: {
          title: 'الباب القديم', icon: '🌅',
          text: 'تقف أمام باب قديم في آخر الشارع، والمفتاح في يدك. خلفك صوت المدينة، وأمامك صوت آخر خفيض يأتي من الداخل.',
          choices: [
            { t: 'افتح الباب وادخل', to: 'n2', fx: { courage: 10 } },
            { t: 'اقرع الباب أولًا', to: 'n2' },
            { t: 'ارجع إلى البيت', to: 'e_home' }
          ]
        },
        n2: {
          title: 'القاعة', icon: '🕯️',
          text: 'قاعة واسعة، وفي وسطها صندوق خشبي مغلق، وعلى الحائط ورقة مكتوب فيها: «من دخل بلا شجاعة، لا يفتح ما في الداخل».',
          choices: [
            { t: 'اقترب من الصندوق وافتحه', to: 'n3', req: { courage: 40 } },
            { t: 'اقرأ الورقة مرة أخرى ثم اقترب', to: 'n3', fx: { courage: 10 } },
            { t: 'اخرج من الباب', to: 'e_home' }
          ]
        },
        n3: {
          title: 'الصندوق', icon: '🗝️',
          text: 'الصندوق أمامك، والمفتاح في يدك، والصوت الخفيض يقترب من خلفك خطوة بعد خطوة.',
          choices: [
            { t: 'افتح الصندوق الآن', to: 'e_treasure' },
            { t: 'اتركه واخرج', to: 'e_leave' }
          ]
        },
        e_treasure: {
          ending: true, type: 'win', icon: '🏆', score: 100,
          title: 'النهاية الحقيقية: ما في الصندوق',
          text: 'في الصندوق ورقة واحدة مكتوب فيها بخط قديم: «من فتح هذا الصندوق، صار عليه أن يكتب ما فيه». وهكذا صرت كاتبًا، وهذه أول قصة تكتبها.'
        },
        e_leave: {
          ending: true, type: 'open', icon: '🚪', score: 50,
          title: 'نهاية: من خرج',
          text: 'أغلقت الباب خلفك، والصوت الخفيض بقي في الداخل. في الصباح كان الباب مبنيًا بالطوب، ولم يصدقك أحد. لكنك تعرف أنك سمعت ما سمعت.'
        },
        e_home: {
          ending: true, type: 'neutral', icon: '🏠', score: 40,
          title: 'نهاية: البيت',
          text: 'رجعت إلى البيت وأغلقت الباب. المفتاح بقي في جيبك سنوات، وكلما مررت بالشارع نظرت إلى الباب القديم وتذكرت أنك كنت قادرًا على فتحه.'
        }
      }
    };
  }

  /* قالب تانٍ مختلف: اختيار بالنرد 🎲 + مشهد فشل + نهاية مفتوحة */
  function templateStory2() {
    return {
      id: 'custom-' + Date.now(),
      title: 'المكالمة الأخيرة',
      desc: 'قالب تانٍ: اختيار بالنرد 🎲 ومشهد فشل وثلاث نهايات. مناسب لقصة تشويق قصيرة.',
      cover: { emoji: '📵', grad: ['#1a2a3a', '#080d14'] },
      difficulty: 'متوسطة',
      minutes: 5,
      stats: [
        { key: 'trust', name: 'الثقة', icon: '🤝', max: 100, start: 30, color: '#6fb2e8' },
        { key: 'time', name: 'الوقت', icon: '⏳', max: 100, start: 60, color: '#e8b34b' }
      ],
      start: 'n1',
      nodes: {
        n1: {
          title: 'الرنين', icon: '🌙',
          text: 'الساعة الثانية بعد منتصف الليل، والهاتف يرن على رقم لا تعرفه. هذا هو الرنين الرابع، والشاشة تضيء وحدها في الغرفة المظلمة.',
          choices: [
            { t: 'أرفع السماعة وأستمع', to: 'n2', fx: { trust: 10 } },
            { t: 'أرفع وأسأل: من أنت؟', to: 'n2', fx: { time: -10 } },
            { t: 'أتركه يرن حتى يسكت', to: 'e_silence' }
          ]
        },
        n2: {
          title: 'الصوت', icon: '🎧',
          text: 'صوت هادئ يقول: «عندي عشر دقائق فقط قبل أن ينقطع الخط. أنا في العنوان الذي سأقوله لك الآن، ولا أحد غيرك يعرف أنني هنا».',
          choices: [
            { t: 'أصدّقه وأكتب العنوان بسرعة', to: 'n3', fx: { trust: 15 }, chance: 0.6, failTo: 'e_wrong', failFx: { time: -20 } },
            { t: 'أسأله سؤالًا واحدًا: كيف عرفت رقمي؟', to: 'n3', fx: { trust: -5, time: -10 } },
            { t: 'أغلق الخط', to: 'e_silence' }
          ]
        },
        n3: {
          title: 'العنوان', icon: '🚪',
          text: 'أنت واقف أمام البناية، والعنوان مكتوب على ورقة في يدك. في الطابق الثالث نافذة مضاءة، وباب البناية مفتوح قليلًا.',
          choices: [
            { t: 'أصعد وأطرق الباب الآن', to: 'e_saved', req: { trust: 40 } },
            { t: 'أنتظر في السيارة وأراقب النافذة', to: 'e_wait' },
            { t: 'أمشي وأترك العنوان ورائي', to: 'e_silence' }
          ]
        },
        e_saved: {
          ending: true, type: 'win', icon: '🏆', score: 100,
          title: 'النهاية: الباب الذي انفتح',
          text: 'فتحت الباب بهدوء. في الداخل كان هناك شخص ينتظر منذ ساعات، ولم يقل شيئًا، لكنه أشار إلى الكرسي وتنفّس للمرة الأولى منذ أن رنّ الهاتف.'
        },
        e_wrong: {
          ending: true, type: 'open', icon: '🌫️', score: 45,
          title: 'النهاية: العنوان الخطأ',
          text: 'أخذك العنوان إلى شارع آخر، وطرقت بابًا ليس بابه. وقف رجل غريب ينظر إليك في الليل، ولم تعرف أبدًا من كان على الخط، ولا إن كان كلامه صحيحًا.'
        },
        e_wait: {
          ending: true, type: 'neutral', icon: '🚗', score: 60,
          title: 'النهاية: النافذة المضاءة',
          text: 'انتظرت في السيارة والنافذة مضاءة. في الثالثة صباحًا انطفأ النور، ونزل رجل لا تعرفه ومشى في الشارع بلا نظرة واحدة إليك.'
        },
        e_silence: {
          ending: true, type: 'open', icon: '📵', score: 40,
          title: 'النهاية: الرنين الذي سكت',
          text: 'سكت الهاتف، وعادت الغرفة إلى ظلامها. بعد أسبوع وصلك خطاب بلا اسم ولا عنوان، وفيه جملة واحدة: «كنت قريبًا».'
        }
      }
    };
  }

  function nodeIds() { return Object.keys(story.nodes); }

  function validate(s) {
    s = s || story;
    if (!s.title || !s.title.trim()) return 'القصة بلا عنوان';
    // ألوان الغلاف والمؤشرات من ملفات مستوردة لازم تعدي قائمة السماح
    const isSafe = (window.IMA && window.IMA.isSafeColor) || (() => false);
    const grad = (s.cover && s.cover.grad) || [];
    if (!Array.isArray(grad) || grad.some(c => !isSafe(c))) return 'ألوان غلاف غير صالحة في ملف القصة';
    if ((s.stats || []).some(d => d && d.color !== undefined && !isSafe(d.color))) return 'ألوان مؤشرات غير صالحة في ملف القصة';
    if (!s.start || !s.nodes[s.start]) return 'مشهد البداية غير موجود';
    const ids = Object.keys(s.nodes);
    for (const id of ids) {
      const n = s.nodes[id];
      if (!n.ending) {
        if (!n.choices || !n.choices.length) return 'المشهد «' + (n.title || id) + '» بلا اختيارات وليس نهاية';
        for (const c of n.choices) {
          if (!c.to || !s.nodes[c.to]) return 'اختيار في «' + (n.title || id) + '» يشير إلى مشهد غير موجود';
          if (c.failTo && !s.nodes[c.failTo]) return 'مشهد الفشل في «' + (n.title || id) + '» غير موجود';
          if (c.req) for (const k of Object.keys(c.req)) {
            if (!k.startsWith('flag:') && !(s.stats || []).some(d => d.key === k))
              return 'شرط غير معروف في «' + (n.title || id) + '»: ' + k;
          }
        }
      }
    }
    if (!ids.some(id => s.nodes[id].ending)) return 'القصة بلا نهايات؛ أضف مشهد نهاية واحدًا على الأقل';
    return null;
  }

  /* ====== الشاشات ====== */
  function render() {
    const root = document.getElementById('editor-root');
    if (!story) return renderList(root);
    renderStory(root);
  }

  function renderList(root) {
    const mine = LS.get('my_stories', []);
    root.innerHTML =
      '<div class="ed-toolbar">' +
        '<button class="btn btn-gold" id="ed-new">✚ قصة جديدة (قالب جاهز)</button>' +
        '<button class="btn btn-ghost small" id="ed-tpl2">🎲 قالب تانٍ (فيه نرد)</button>' +
        '<button class="btn btn-ghost small" id="ed-blank">قصة فارغة</button>' +
      '</div>' +
      '<div id="ed-list"></div>';
    document.getElementById('ed-new').addEventListener('click', () => {
      story = templateStory(); editing = story.start; Sound.click(); render();
      note('✅ القالب جاهز — غيّر النصوص واضغط «▶ تجربة اللعب». ثلاث دقايق وتكون قصتك جاهزة.');
    });
    document.getElementById('ed-tpl2').addEventListener('click', () => {
      story = templateStory2(); editing = story.start; Sound.click(); render();
      note('✅ القالب التاني جاهز — فيه اختيار بالنرد 🎲 ومشهد فشل. جرّبه بـ«▶ تجربة اللعب».');
    });
    document.getElementById('ed-blank').addEventListener('click', () => {
      story = blankStory(); editing = story.start; Sound.click(); render();
    });
    const list = document.getElementById('ed-list');
    (Array.isArray(mine) ? mine : []).filter(s => s && typeof s === 'object' && s.id && s.nodes).forEach(s => {
      const el = document.createElement('div');
      el.className = 'node-item';
      el.innerHTML = '<span class="n-icon">' + ((s.cover && s.cover.emoji) || '📖') + '</span>' +
        '<div class="n-info"><b>' + esc(s.title) + '</b><span>' + esc(s.desc) + '</span></div>' +
        '<button class="btn btn-ghost small" data-a="share">🔗</button>' +
        '<button class="btn btn-ghost small" data-a="play">▶</button>' +
        '<button class="btn btn-ghost small danger" data-a="del">🗑</button>';
      el.querySelector('[data-a=share]').addEventListener('click', e => {
        e.stopPropagation();
        copyShareLink(s);
      });
      el.querySelector('[data-a=play]').addEventListener('click', e => {
        e.stopPropagation();
        const err = validate(s);
        if (err) { toast('⚠ ' + err); return; }
        window.IMA.startStory(s, s.id);
      });
      el.querySelector('[data-a=del]').addEventListener('click', e => {
        e.stopPropagation();
        if (!confirm('تحذف «' + s.title + '» نهائيًا؟')) return;
        LS.set('my_stories', (LS.get('my_stories', []) || []).filter(x => x && x.id !== s.id));
        render();
      });
      el.addEventListener('click', () => { story = s; editing = s.start; Sound.click(); render(); });
      list.appendChild(el);
    });
    if (!mine.length) {
      list.innerHTML = '<div class="muted" style="margin:24px 0">' +
        '<p>لا قصص بعد. اضغط «قصة جديدة» فتحصل على قالب جاهز (ثلاثة مشاهد وثلاث نهايات) تلعبه فورًا وتعدّله في دقائق.</p>' +
        '<p style="margin-top:6px">وهناك «قالب تانٍ» فيه اختيار بالنرد 🎲 ومشهد فشل. وإن أردت صفحة بيضاء تمامًا، اضغط «قصة فارغة».</p>' +
        '</div>';
    }
  }

  function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  /* رسالة تحت شريط الأدوات بدل التوست، عشان التوست كان بيغطي الشريط */
  function note(msg) {
    const el = document.getElementById('ed-note');
    if (!el) { toast(msg); return; }
    el.textContent = msg;
    el.hidden = false;
  }

  function renderStory(root) {
    root.innerHTML =
      '<div class="ed-toolbar">' +
        '<button class="btn btn-ghost small" id="ed-back">← قصصي</button>' +
        '<button class="btn btn-gold small" id="ed-save">💾 حفظ</button>' +
        '<button class="btn btn-ghost small" id="ed-play">▶ تجربة اللعب</button>' +
        '<button class="btn btn-ghost small" id="ed-share">🔗 نسخ رابط المشاركة</button>' +
        '<button class="btn btn-ghost small" id="ed-export">⬇ تصدير JSON</button>' +
      '</div>' +
      '<div class="ed-note" id="ed-note" hidden></div>' +
      '<div class="ed-validation" id="ed-validation"></div>' +
      '<div class="card"><h4 class="ed-h">بطاقة القصة</h4><div class="ed-meta">' +
        '<div class="field"><label>العنوان</label><input id="m-title" value="' + esc(story.title) + '"></div>' +
        '<div class="field"><label>الغلاف (إيموجي)</label><input id="m-emoji" maxlength="4" value="' + story.cover.emoji + '"></div>' +
        '<div class="field full"><label>الوصف</label><input id="m-desc" value="' + esc(story.desc) + '"></div>' +
        '<div class="field"><label>الصعوبة</label><select id="m-diff">' +
          ['سهلة','متوسطة','صعبة'].map(d => '<option' + (story.difficulty === d ? ' selected' : '') + '>' + d + '</option>').join('') +
        '</select></div>' +
        '<div class="field"><label>المدة التقريبية (دقائق)</label><input id="m-min" type="number" min="1" value="' + story.minutes + '"></div>' +
      '</div>' +
      '<h4 class="ed-h">النقاط (مثل الصحة والذهب)</h4><div id="m-stats"></div>' +
      '<button class="btn btn-ghost small" id="m-add-stat">✚ نقطة جديدة</button>' +
      '</div>' +
      '<div class="card" style="margin-top:14px"><h4 class="ed-h">المشاهد (' + nodeIds().length + ')</h4>' +
        '<div id="m-nodes"></div>' +
        '<button class="btn btn-ghost small" id="m-add-node">✚ مشهد جديد</button>' +
      '</div>' +
      '<div class="card ed-editor-panel" id="m-panel" hidden></div>';

    // بطاقة القصة
    on('ed-back', 'click', () => { story = null; editing = null; render(); });
    on('ed-save', 'click', saveStory);
    on('ed-play', 'click', () => {
      const err = validate();
      if (err) { toast('⚠ ' + err); return; }
      saveStory(true);
      window.IMA.startStory(story, story.id);
    });
    on('ed-share', 'click', () => copyShareLink(story));
    on('ed-export', 'click', exportStory);
    on('m-title', 'input', e => { story.title = e.target.value; });
    on('m-desc', 'input', e => { story.desc = e.target.value; });
    on('m-emoji', 'input', e => { story.cover.emoji = e.target.value || '📜'; });
    on('m-diff', 'change', e => { story.difficulty = e.target.value; });
    on('m-min', 'input', e => { story.minutes = parseInt(e.target.value, 10) || 10; });

    renderStatsEditor();
    on('m-add-stat', 'click', () => {
      const p = PRESET_STATS.find(p => !story.stats.some(s => s.key === p.key)) || PRESET_STATS[0];
      story.stats.push({ key: p.key + (story.stats.length + 1), name: p.name, icon: p.icon, max: 100, start: 50, color: p.color });
      renderStatsEditor();
    });

    renderNodeList();
    on('m-add-node', 'click', () => {
      const id = 'n' + (Math.max(0, ...nodeIds().map(x => parseInt(x.replace(/\D/g, ''), 10) || 0)) + 1);
      story.nodes[id] = { title: 'مشهد جديد', icon: '📜', text: '', choices: [] };
      editing = id;
      renderNodeList();
      renderPanel();
    });

    if (editing) renderPanel();
    renderValidation();
  }

  function on(id, ev, fn) { document.getElementById(id).addEventListener(ev, fn); }

  function renderStatsEditor() {
    const wrap = document.getElementById('m-stats');
    wrap.innerHTML = '';
    story.stats.forEach((s, i) => {
      const row = document.createElement('div');
      row.className = 'stat-def';
      row.innerHTML =
        '<input value="' + s.icon + '" title="الأيقونة" style="width:52px" data-f="icon">' +
        '<input value="' + esc(s.name) + '" placeholder="الاسم" data-f="name">' +
        '<input value="' + s.key + '" placeholder="المفتاح (حروف لاتينية)" dir="ltr" data-f="key">' +
        '<input type="number" value="' + s.max + '" title="الحد الأقصى" data-f="max">' +
        '<input type="number" value="' + s.start + '" title="قيمة البداية" data-f="start">' +
        '<button class="icon-btn" title="حذف">🗑</button>';
      row.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
        const f = inp.dataset.f;
        s[f] = (f === 'max' || f === 'start') ? (parseInt(inp.value, 10) || 0) : inp.value;
      }));
      row.querySelector('button').addEventListener('click', () => {
        if (story.stats.length <= 1) { toast('أبقِ نقطة واحدة على الأقل'); return; }
        story.stats.splice(i, 1);
        renderStatsEditor();
      });
      wrap.appendChild(row);
    });
  }

  function renderNodeList() {
    const wrap = document.getElementById('m-nodes');
    wrap.innerHTML = '';
    nodeIds().forEach(id => {
      const n = story.nodes[id];
      const el = document.createElement('div');
      el.className = 'node-item';
      el.innerHTML = '<span class="n-icon">' + (n.icon || '📜') + '</span>' +
        '<div class="n-info"><b>' + esc(n.title || id) + ' <span class="subtle">(' + id + ')</span></b>' +
        '<span>' + esc((n.text || '').slice(0, 60)) + '…</span></div>' +
        (id === story.start ? '<span class="n-badge start">البداية</span>' : '') +
        (n.ending ? '<span class="n-badge ending">نهاية</span>' : '');
      el.addEventListener('click', () => { editing = id; renderNodeList(); renderPanel(); });
      wrap.appendChild(el);
    });
  }

  function renderPanel() {
    const panel = document.getElementById('m-panel');
    const id = editing;
    const n = story.nodes[id];
    if (!n) { panel.hidden = true; return; }
    panel.hidden = false;
    const options = nodeIds().map(x => '<option value="' + x + '"' + '>' + x + ' — ' + esc((story.nodes[x].title || '').slice(0, 20)) + '</option>').join('');
    panel.innerHTML =
      '<h4 class="ed-h">تحرير المشهد: ' + esc(n.title || id) + '</h4>' +
      '<div class="ed-meta">' +
        '<div class="field"><label>عنوان المشهد</label><input id="p-title" value="' + esc(n.title || '') + '"></div>' +
        '<div class="field"><label>الأيقونة</label><input id="p-icon" maxlength="4" value="' + (n.icon || '📜') + '"> ' +
          EMOJIS.slice(0, 12).map(e => '<span style="cursor:pointer" class="emoji-pick" data-e="' + e + '">' + e + '</span>').join(' ') + '</div>' +
        '<div class="field full"><label>النص (بالفصحى، سطر لكل فقرة)</label><textarea id="p-text">' + esc(n.text || '') + '</textarea></div>' +
        '<div class="field"><label>هل هذا نهاية؟</label><select id="p-ending">' +
          '<option value="">لا، مشهد عادي</option>' +
          '<option value="win"' + (n.ending && n.type === 'win' ? ' selected' : '') + '>نهاية منتصرة 🏆</option>' +
          '<option value="death"' + (n.ending && n.type === 'death' ? ' selected' : '') + '>نهاية مأساوية 💀</option>' +
          '<option value="neutral"' + (n.ending && n.type === 'neutral' ? ' selected' : '') + '>نهاية مفتوحة 🌫️</option>' +
        '</select></div>' +
        '<div class="field"><label>اجعله البداية؟</label>' +
          '<button class="btn btn-ghost small" id="p-make-start"' + (id === story.start ? ' disabled' : '') + '>اجعل هذا المشهد بداية القصة</button></div>' +
      '</div>' +
      '<div id="p-choices"></div>' +
      '<button class="btn btn-ghost small" id="p-add-choice">✚ اختيار جديد</button> ' +
      '<button class="btn btn-ghost small danger" id="p-del-node">🗑 حذف المشهد</button>';

    on('p-title', 'input', e => { n.title = e.target.value; renderNodeList(); });
    on('p-icon', 'input', e => { n.icon = e.target.value; renderNodeList(); });
    panel.querySelectorAll('.emoji-pick').forEach(s => s.addEventListener('click', () => {
      n.icon = s.dataset.e; document.getElementById('p-icon').value = n.icon; renderNodeList();
    }));
    on('p-text', 'input', e => { n.text = e.target.value; renderNodeList(); });
    on('p-ending', 'change', e => {
      if (e.target.value) { n.ending = true; n.type = e.target.value; delete n.choices; }
      else { delete n.ending; delete n.type; n.choices = n.choices || []; }
      renderNodeList(); renderPanel(); renderValidation();
    });
    on('p-make-start', 'click', () => { story.start = id; renderNodeList(); renderPanel(); });
    on('p-del-node', 'click', () => {
      if (id === story.start) { toast('لا يمكن حذف مشهد البداية'); return; }
      if (!confirm('تحذف هذا المشهد؟ الاختيارات المؤدية إليه ستصبح مكسورة.')) return;
      delete story.nodes[id];
      editing = null;
      renderNodeList(); renderPanel(); renderValidation();
    });
    on('p-add-choice', 'click', () => {
      n.choices = n.choices || [];
      n.choices.push({ t: 'اختيار جديد', to: nodeIds()[0] });
      renderChoices();
      renderValidation();
    });

    renderChoices();
  }

  function renderChoices() {
    const id = editing;
    const n = story.nodes[id];
    const wrap = document.getElementById('p-choices');
    if (!wrap) return;
    wrap.innerHTML = '';
    if (n.ending) return;
    (n.choices || []).forEach((c, i) => {
      const box = document.createElement('div');
      box.className = 'choice-edit';
      const options = nodeIds().map(x => '<option value="' + x + '"' + (c.to === x ? ' selected' : '') + '>' + x + '</option>').join('');
      const failOptions = '<option value="">(بلا مشهد فشل)</option>' + nodeIds().map(x => '<option value="' + x + '"' + (c.failTo === x ? ' selected' : '') + '>' + x + '</option>').join('');
      box.innerHTML =
        '<div class="row">' +
          '<input class="ce-text" value="' + esc(c.t) + '" placeholder="نص الاختيار">' +
          '<select class="ce-to" title="المشهد التالي">' + options + '</select>' +
          '<button class="icon-btn" title="حذف الاختيار">🗑</button>' +
        '</div>' +
        '<div class="row" style="margin-top:6px">' +
          '<label class="subtle">🎲 نجاح٪</label><input class="ce-small ce-chance" type="number" min="0" max="100" placeholder="100" value="' + (typeof c.chance === 'number' ? Math.round(c.chance * 100) : '') + '">' +
          '<label class="subtle">عند الفشل:</label><select class="ce-failto">' + failOptions + '</select>' +
        '</div>' +
        '<div class="fx-row" data-i="' + i + '"></div>' +
        '<button class="btn btn-ghost small ce-add-fx">✚ تأثير على النقاط</button> ' +
        '<button class="btn btn-ghost small ce-add-req">🔒 شرط</button>';
      box.querySelector('.ce-text').addEventListener('input', e => { c.t = e.target.value; });
      box.querySelector('.ce-to').addEventListener('change', e => { c.to = e.target.value; renderValidation(); });
      box.querySelector('.ce-chance').addEventListener('input', e => {
        const v = parseInt(e.target.value, 10);
        if (isNaN(v) || v >= 100) delete c.chance; else c.chance = v / 100;
      });
      box.querySelector('.ce-failto').addEventListener('change', e => {
        if (e.target.value) c.failTo = e.target.value; else delete c.failTo;
      });
      box.querySelector('.icon-btn').addEventListener('click', () => {
        n.choices.splice(i, 1); renderChoices(); renderValidation();
      });
      box.querySelector('.ce-add-fx').addEventListener('click', () => {
        c.fx = c.fx || {};
        const free = story.stats.find(s => !(s.key in c.fx));
        c.fx[free ? free.key : story.stats[0].key] = (c.fx[free ? free.key : story.stats[0].key] || 0) + 5;
        renderChoices();
      });
      box.querySelector('.ce-add-req').addEventListener('click', () => {
        c.req = c.req || {};
        const free = story.stats.find(s => !(s.key in c.req));
        c.req[free ? free.key : story.stats[0].key] = 50;
        renderChoices();
      });
      wrap.appendChild(box);
      renderFxRow(box.querySelector('.fx-row'), c);
    });
  }

  function renderFxRow(row, c) {
    row.innerHTML = '';
    const mk = (obj, kind) => {
      Object.keys(obj || {}).forEach(k => {
        const frag = document.createElement('span');
        frag.style.cssText = 'display:inline-flex;gap:4px;align-items:center;background:#180d10;border:1px solid #3a2228;border-radius:8px;padding:3px 6px';
        const statOpts = story.stats.map(s => '<option value="' + s.key + '"' + (s.key === k ? ' selected' : '') + '>' + s.name + '</option>').join('');
        frag.innerHTML = (kind === 'req' ? '🔒' : '⚡') +
          '<select>' + statOpts + '</select>' +
          '<input type="number" value="' + obj[k] + '" style="width:56px">' +
          '<span style="cursor:pointer;color:#e05555">✖</span>';
        frag.querySelector('select').addEventListener('change', e => {
          const v = obj[k]; delete obj[k]; obj[e.target.value] = v; renderFxRow(row, c);
        });
        frag.querySelector('input').addEventListener('input', e => { obj[k] = parseInt(e.target.value, 10) || 0; });
        frag.querySelector('span:last-child').addEventListener('click', () => {
          delete obj[k]; renderFxRow(row, c);
        });
        row.appendChild(frag);
      });
    };
    mk(c.fx, 'fx');
    mk(c.req, 'req');
  }

  /* عدّ عربي سليم: ١ مشهد، ٢ مشهدان، ٣-١٠ مشاهد، ١١+ مشهدًا */
  function arCount(n, one, two, few, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return (n >= 3 && n <= 10 ? few : many);
  }

  function renderValidation() {
    const el = document.getElementById('ed-validation');
    if (!el) return;
    const err = validate();
    const ns = nodeIds().length;
    const es = nodeIds().filter(x => story.nodes[x].ending).length;
    el.innerHTML = err
      ? '<span class="err">⚠ ' + err + '</span>'
      : '<span class="ok">✓ القصة سليمة: ' + ns + ' ' + arCount(ns, 'مشهد', 'مشهدان', 'مشاهد', 'مشهدًا') + '، ' +
        es + ' ' + arCount(es, 'نهاية', 'نهايتان', 'نهايات', 'نهاية') + '.</span>';
  }

  function saveStory(silent) {
    const err = validate();
    if (err) { toast('⚠ ' + err); return false; }
    const mine = LS.get('my_stories', []);
    const idx = (Array.isArray(mine) ? mine : []).findIndex(x => x && x.id === story.id);
    if (idx >= 0) mine[idx] = story; else mine.push(story);
    LS.set('my_stories', mine);
    renderValidation();
    if (!silent) toast('💾 حُفظت «' + story.title + '»');
    return true;
  }

  function copyShareLink(s) {
    const link = location.origin + location.pathname + '#s=' + window.IMA.encodeStory(s);
    const done = () => toast('🔗 نُسخ الرابط! أرسله لأي شخص ليلعب قصتك');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done, () => prompt('انسخ الرابط:', link));
    } else prompt('انسخ الرابط:', link);
  }

  function exportStory() {
    const blob = new Blob([JSON.stringify(story, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (story.title || 'story').replace(/[\\/:*?"<>|]/g, '') + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  window.IMAEditor = {
    open() { story = null; editing = null; render(); },
    validate(s) { return validate(s); }
  };
})();
